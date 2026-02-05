import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../components/layout/PageHeader';
import Modal from '../components/common/Modal';
import FarmForm from '../components/farms/FarmForm';
import FarmList from '../components/farms/FarmList';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Pagination from '../components/common/Pagination';
import useFarms from '../hooks/useFarms';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';

const Farms = () => {
  const { t } = useLanguage();
  const { 
    farms, 
    loading, 
    pagination,
    fetchFarms,
    createFarm, 
    updateFarm, 
    deleteFarm 
  } = useFarms();

  const [showModal, setShowModal] = useState(false);
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [farmToDelete, setFarmToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = () => {
    setSelectedFarm(null);
    setShowModal(true);
  };

  const handleEdit = (farm) => {
    setSelectedFarm(farm);
    setShowModal(true);
  };

  const handleView = (farm) => {
    // TODO: Navigate to farm details page
    console.log('View farm:', farm);
    toast.success('Farm details coming soon!');
  };

  const handleDeleteClick = (farm) => {
    setFarmToDelete(farm);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!farmToDelete) return;

    setSubmitting(true);
    const result = await deleteFarm(farmToDelete.id);
    setSubmitting(false);

    if (result.success) {
      setShowDeleteDialog(false);
      setFarmToDelete(null);
    }
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);

    let result;
    if (selectedFarm) {
      result = await updateFarm(selectedFarm.id, formData);
    } else {
      result = await createFarm(formData);
    }

    setSubmitting(false);

    if (result.success) {
      setShowModal(false);
      setSelectedFarm(null);
    }
  };

  const handlePageChange = (page) => {
    fetchFarms({ page, limit: pagination.limit });
  };

  return (
    <div>
      <PageHeader
        title={t('farms.title')}
        subtitle={t('farms.myFarms')}
        actionLabel={t('farms.addFarm')}
        actionIcon={FiPlus}
        action={handleAdd}
      />

      <FarmList
        farms={farms}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onAdd={handleAdd}
      />

      {!loading && farms.length > 0 && (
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
        title={selectedFarm ? t('farms.editFarm') : t('farms.addFarm')}
        size="lg"
      >
        <FarmForm
          farm={selectedFarm}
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
        title="Delete Farm"
        message={`Are you sure you want to delete "${farmToDelete?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        loading={submitting}
      />
    </div>
  );
};

export default Farms;