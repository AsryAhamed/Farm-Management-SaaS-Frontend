import React, { useState, useEffect } from 'react';
import { FiPlus, FiFilter, FiDownload } from 'react-icons/fi';
import PageHeader from '../components/layout/PageHeader';
import Modal from '../components/common/Modal';
import Card from '../components/common/Card';
import Select from '../components/common/Select';
import Input from '../components/common/Input';
import YieldForm from '../components/yields/YieldForm';
import YieldList from '../components/yields/YieldList';
import YieldSummary from '../components/yields/YieldSummary';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Pagination from '../components/common/Pagination';
import useYields from '../hooks/useYields';
import useFarms from '../hooks/useFarms';
import useCrops from '../hooks/useCrops';
import { useLanguage } from '../context/LanguageContext';
import exportService from '../services/export';
import toast from 'react-hot-toast';

const Yields = () => {
  const { t } = useLanguage();
  const { 
    yields, 
    loading, 
    pagination,
    fetchYields,
    createYield, 
    updateYield, 
    deleteYield,
    // eslint-disable-next-line no-unused-vars
    getYieldComparison,
  } = useYields();

  const { farms } = useFarms(false);
  const { crops } = useCrops(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedYield, setSelectedYield] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [yieldToDelete, setYieldToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [summary, setSummary] = useState(null);
  const [selectedCropForSummary, setSelectedCropForSummary] = useState('');
  const [filters, setFilters] = useState({
    farm_id: '',
    crop_id: '',
    start_date: '',
    end_date: '',
  });

  useEffect(() => {
    fetchYields(filters);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  useEffect(() => {
    if (selectedCropForSummary) {
      loadCropSummary(selectedCropForSummary);
    }
  }, [selectedCropForSummary]);

  const loadCropSummary = async (cropId) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { getCropYieldSummary } = useYields(false);
    const summaryData = await getCropYieldSummary(cropId);
    setSummary(summaryData);
  };

  const handleAdd = () => {
    setSelectedYield(null);
    setShowModal(true);
  };

  const handleEdit = (yieldData) => {
    setSelectedYield(yieldData);
    setShowModal(true);
  };

  const handleDeleteClick = (yieldData) => {
    setYieldToDelete(yieldData);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!yieldToDelete) return;

    setSubmitting(true);
    const result = await deleteYield(yieldToDelete.id);
    setSubmitting(false);

    if (result.success) {
      setShowDeleteDialog(false);
      setYieldToDelete(null);
      if (selectedCropForSummary) {
        loadCropSummary(selectedCropForSummary);
      }
    }
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);

    let result;
    if (selectedYield) {
      result = await updateYield(selectedYield.id, formData);
    } else {
      result = await createYield(formData);
    }

    setSubmitting(false);

    if (result.success) {
      setShowModal(false);
      setSelectedYield(null);
      if (selectedCropForSummary) {
        loadCropSummary(selectedCropForSummary);
      }
    }
  };

  const handlePageChange = (page) => {
    fetchYields({ ...filters, page, limit: pagination.limit });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      farm_id: '',
      crop_id: '',
      start_date: '',
      end_date: '',
    });
    setSelectedCropForSummary('');
    setSummary(null);
  };

  const handleExport = () => {
    if (yields.length === 0) {
      toast.error('No yields to export');
      return;
    }
    exportService.exportYieldsToCSV(yields);
    toast.success('Yields exported successfully!');
  };

  const farmOptions = farms.map(farm => ({
    value: farm.id,
    label: farm.name
  }));

  const cropOptions = crops.map(crop => ({
    value: crop.id,
    label: `${crop.crop_name} - ${crop.season_name || 'No season'}`
  }));

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div>
      <PageHeader
        title={t('yields.title')}
        subtitle={t('yields.myYields')}
        actionLabel={t('yields.addYield')}
        actionIcon={FiPlus}
        action={handleAdd}
      >
        <button
          onClick={handleExport}
          className="btn btn-outline btn-sm mr-2"
          disabled={yields.length === 0}
        >
          <FiDownload size={16} className="mr-2" />
          Export
        </button>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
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
              label="View Summary For"
              name="summary_crop"
              value={selectedCropForSummary}
              onChange={(e) => setSelectedCropForSummary(e.target.value)}
              options={cropOptions}
              placeholder="Select crop"
            />

            <Input
              label="Start Date"
              name="start_date"
              type="date"
              value={filters.start_date}
              onChange={handleFilterChange}
            />

            <Input
              label="End Date"
              name="end_date"
              type="date"
              value={filters.end_date}
              onChange={handleFilterChange}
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

      {/* Yield Summary for Selected Crop */}
      {summary && <YieldSummary summary={summary} />}

      <YieldList
        yields={yields}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onAdd={handleAdd}
      />

      {!loading && yields.length > 0 && (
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
        title={selectedYield ? t('yields.editYield') : t('yields.addYield')}
        size="lg"
      >
        <YieldForm
          yieldData={selectedYield}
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
        title="Delete Yield Record"
        message={`Are you sure you want to delete this yield record?`}
        confirmLabel="Delete"
        variant="danger"
        loading={submitting}
      />
    </div>
  );
};

export default Yields;