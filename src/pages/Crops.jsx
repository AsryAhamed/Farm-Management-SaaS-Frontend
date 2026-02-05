import React, { useState } from 'react';
import { FiPlus, FiFilter } from 'react-icons/fi';
import PageHeader from '../components/layout/PageHeader';
import Modal from '../components/common/Modal';
import Card from '../components/common/Card';
import Select from '../components/common/Select';
import CropForm from '../components/crops/CropForm';
import CropList from '../components/crops/CropList';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Pagination from '../components/common/Pagination';
import useCrops from '../hooks/useCrops';
import useFarms from '../hooks/useFarms';
import { useLanguage } from '../context/LanguageContext';
import { CROP_STATUS } from '../utils/constants';
import toast from 'react-hot-toast';

const Crops = () => {
  const { t } = useLanguage();
  const { 
    crops, 
    loading, 
    pagination,
    fetchCrops,
    createCrop, 
    updateCrop, 
    deleteCrop 
  } = useCrops();

  const { farms } = useFarms(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [cropToDelete, setCropToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    farm_id: '',
    status: '',
  });

  React.useEffect(() => {
    fetchCrops(filters);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleAdd = () => {
    setSelectedCrop(null);
    setShowModal(true);
  };

  const handleEdit = (crop) => {
    setSelectedCrop(crop);
    setShowModal(true);
  };

  const handleView = (crop) => {
    // TODO: Navigate to crop details page
    console.log('View crop:', crop);
    toast.success('Crop details coming soon!');
  };

  const handleDeleteClick = (crop) => {
    setCropToDelete(crop);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!cropToDelete) return;

    setSubmitting(true);
    const result = await deleteCrop(cropToDelete.id);
    setSubmitting(false);

    if (result.success) {
      setShowDeleteDialog(false);
      setCropToDelete(null);
    }
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);

    let result;
    if (selectedCrop) {
      result = await updateCrop(selectedCrop.id, formData);
    } else {
      result = await createCrop(formData);
    }

    setSubmitting(false);

    if (result.success) {
      setShowModal(false);
      setSelectedCrop(null);
    }
  };

  const handlePageChange = (page) => {
    fetchCrops({ ...filters, page, limit: pagination.limit });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ farm_id: '', status: '' });
  };

  const farmOptions = farms.map(farm => ({
    value: farm.id,
    label: farm.name
  }));

  const statusOptions = Object.entries(CROP_STATUS).map(([key, value]) => ({
    value,
    label: key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')
  }));

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div>
      <PageHeader
        title={t('crops.title')}
        subtitle={t('crops.myCrops')}
        actionLabel={t('crops.addCrop')}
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

      {/* Filters */}
      {showFilters && (
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Filter by Farm"
              name="farm_id"
              value={filters.farm_id}
              onChange={handleFilterChange}
              options={farmOptions}
              placeholder="All farms"
            />

            <Select
              label="Filter by Status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              options={statusOptions}
              placeholder="All statuses"
            />

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="btn btn-secondary w-full"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </Card>
      )}

      <CropList
        crops={crops}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onAdd={handleAdd}
      />

      {!loading && crops.length > 0 && (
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
        title={selectedCrop ? t('crops.editCrop') : t('crops.addCrop')}
        size="lg"
      >
        <CropForm
          crop={selectedCrop}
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
        title="Delete Crop"
        message={`Are you sure you want to delete "${cropToDelete?.crop_name}"? This will also delete all related expenses, activities, and yield records.`}
        confirmLabel="Delete"
        variant="danger"
        loading={submitting}
      />
    </div>
  );
};

export default Crops;