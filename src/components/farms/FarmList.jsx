import React from 'react';
import FarmCard from './FarmCard';
import EmptyState from '../common/EmptyState';
import Loading from '../common/Loading';
import { FiMap } from 'react-icons/fi';

const FarmList = ({ farms, loading, onView, onEdit, onDelete, onAdd }) => {
  if (loading) {
    return <Loading text="Loading farms..." />;
  }

  if (!farms || farms.length === 0) {
    return (
      <EmptyState
        icon={FiMap}
        title="No farms found"
        description="Create your first farm to get started"
        actionLabel="Add Farm"
        action={onAdd}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {farms.map((farm) => (
        <FarmCard
          key={farm.id}
          farm={farm}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default FarmList;