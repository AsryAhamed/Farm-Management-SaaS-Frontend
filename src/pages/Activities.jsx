import React, { useState, useEffect } from 'react';
import { FiPlus, FiFilter, FiClock, FiAlertTriangle } from 'react-icons/fi';
import PageHeader from '../components/layout/PageHeader';
import Modal from '../components/common/Modal';
import Card from '../components/common/Card';
import Select from '../components/common/Select';
import Input from '../components/common/Input';
import ActivityForm from '../components/activities/ActivityForm';
import ActivityList from '../components/activities/ActivityList';
import UpcomingActivities from '../components/activities/UpcomingActivities';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Pagination from '../components/common/Pagination';
import useActivities from '../hooks/useActivities';
import useFarms from '../hooks/useFarms';
import useCrops from '../hooks/useCrops';
import { useLanguage } from '../context/LanguageContext';
import { ACTIVITY_TYPES, ACTIVITY_STATUS } from '../utils/constants';
import toast from 'react-hot-toast';

const Activities = () => {
  const { t } = useLanguage();
  const { 
    activities, 
    loading, 
    pagination,
    fetchActivities,
    createActivity, 
    updateActivity, 
    deleteActivity,
    completeActivity,
    getUpcomingActivities,
    getOverdueActivities,
  } = useActivities();

  const { farms } = useFarms(false);
  const { crops } = useCrops(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [upcomingActivities, setUpcomingActivities] = useState([]);
  const [overdueActivities, setOverdueActivities] = useState([]);
  const [filters, setFilters] = useState({
    farm_id: '',
    crop_id: '',
    status: '',
    activity_type: '',
  });

  useEffect(() => {
    fetchActivities(filters);
    loadUpcomingActivities();
    loadOverdueActivities();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const loadUpcomingActivities = async () => {
    const upcoming = await getUpcomingActivities(7);
    setUpcomingActivities(upcoming);
  };

  const loadOverdueActivities = async () => {
    const overdue = await getOverdueActivities();
    setOverdueActivities(overdue);
  };

  const handleAdd = () => {
    setSelectedActivity(null);
    setShowModal(true);
  };

  const handleEdit = (activity) => {
    setSelectedActivity(activity);
    setShowModal(true);
  };

  const handleDeleteClick = (activity) => {
    setActivityToDelete(activity);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!activityToDelete) return;

    setSubmitting(true);
    const result = await deleteActivity(activityToDelete.id);
    setSubmitting(false);

    if (result.success) {
      setShowDeleteDialog(false);
      setActivityToDelete(null);
      loadUpcomingActivities();
      loadOverdueActivities();
    }
  };

  const handleComplete = async (activity) => {
    const result = await completeActivity(activity.id, {
      completed_date: new Date().toISOString().split('T')[0]
    });

    if (result.success) {
      loadUpcomingActivities();
      loadOverdueActivities();
      toast.success('Activity marked as completed!');
    }
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);

    let result;
    if (selectedActivity) {
      result = await updateActivity(selectedActivity.id, formData);
    } else {
      result = await createActivity(formData);
    }

    setSubmitting(false);

    if (result.success) {
      setShowModal(false);
      setSelectedActivity(null);
      loadUpcomingActivities();
      loadOverdueActivities();
    }
  };

  const handlePageChange = (page) => {
    fetchActivities({ ...filters, page, limit: pagination.limit });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      farm_id: '',
      crop_id: '',
      status: '',
      activity_type: '',
    });
  };

  const farmOptions = farms.map(farm => ({
    value: farm.id,
    label: farm.name
  }));

  const cropOptions = crops.map(crop => ({
    value: crop.id,
    label: `${crop.crop_name} - ${crop.season_name || 'No season'}`
  }));

  const statusOptions = Object.entries(ACTIVITY_STATUS).map(([key, value]) => ({
    value,
    label: key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')
  }));

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div>
      <PageHeader
        title={t('activities.title')}
        subtitle={t('activities.myActivities')}
        actionLabel={t('activities.addActivity')}
        actionIcon={FiPlus}
        action={handleAdd}
      >
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn btn-outline btn-sm relative"
        >
          <FiFilter size={16} className="mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {upcomingActivities.length > 0 && (
          <Card className="bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-800 mb-1">Upcoming Activities</p>
                <p className="text-3xl font-bold text-blue-900">{upcomingActivities.length}</p>
              </div>
              <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
                <FiClock className="text-white" size={28} />
              </div>
            </div>
          </Card>
        )}

        {overdueActivities.length > 0 && (
          <Card className="bg-red-50 border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-800 mb-1">Overdue Activities</p>
                <p className="text-3xl font-bold text-red-900">{overdueActivities.length}</p>
              </div>
              <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center">
                <FiAlertTriangle className="text-white" size={28} />
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Upcoming Activities Widget */}
      {upcomingActivities.length > 0 && (
        <UpcomingActivities 
          activities={upcomingActivities}
          onViewAll={() => setFilters({ ...filters, status: 'pending' })}
        />
      )}

      {/* Filters */}
      {showFilters && (
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Farm"
              name="farm_id"
              value={filters.farm_id}
              onChange={handleFilterChange}
              options={farmOptions}
              placeholder="All farms"
            />

            <Select
              label="Crop"
              name="crop_id"
              value={filters.crop_id}
              onChange={handleFilterChange}
              options={cropOptions}
              placeholder="All crops"
            />

            <Select
              label="Status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              options={statusOptions}
              placeholder="All statuses"
            />

            <Select
              label="Activity Type"
              name="activity_type"
              value={filters.activity_type}
              onChange={handleFilterChange}
              options={ACTIVITY_TYPES}
              placeholder="All types"
            />
          </div>

          <div className="mt-4">
            <button
              onClick={clearFilters}
              className="btn btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </Card>
      )}

      <ActivityList
        activities={activities}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onComplete={handleComplete}
        onAdd={handleAdd}
      />

      {!loading && activities.length > 0 && (
        <div className="mt-8">
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => !submitting && setShowModal(false)}
        title={selectedActivity ? t('activities.editActivity') : t('activities.addActivity')}
        size="lg"
      >
        <ActivityForm
          activity={selectedActivity}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
          loading={submitting}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => !submitting && setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Activity"
        message={`Are you sure you want to delete "${activityToDelete?.title}"?`}
        confirmLabel="Delete"
        variant="danger"
        loading={submitting}
      />
    </div>
  );
};

export default Activities;