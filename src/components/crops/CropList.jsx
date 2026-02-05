import React from 'react';
import CropCard from './CropCard';
import EmptyState from '../common/EmptyState';
import Loading from '../common/Loading';
import { GiWheat } from 'react-icons/gi';

const CropList = ({ crops, loading, onView, onEdit, onDelete, onAdd }) => {
  if (loading) {
    return <Loading text="Loading crops..." />;
  }

  if (!crops || crops.length === 0) {
    return (
      <EmptyState
        icon={GiWheat}
        title="No crops found"
        description="Add your first crop to start tracking"
        actionLabel="Add Crop"
        action={onAdd}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {crops.map((crop) => (
        <CropCard
          key={crop.id}
          crop={crop}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CropList;