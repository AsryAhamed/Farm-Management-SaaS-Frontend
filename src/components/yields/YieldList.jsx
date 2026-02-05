import React from 'react';
import YieldCard from './YieldCard';
import EmptyState from '../common/EmptyState';
import Loading from '../common/Loading';
import { FiTrendingUp } from 'react-icons/fi';

const YieldList = ({ yields, loading, onEdit, onDelete, onAdd }) => {
  if (loading) {
    return <Loading text="Loading yields..." />;
  }

  if (!yields || yields.length === 0) {
    return (
      <EmptyState
        icon={FiTrendingUp}
        title="No yield records found"
        description="Start recording your harvest yields"
        actionLabel="Add Yield"
        action={onAdd}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {yields.map((yieldData) => (
        <YieldCard
          key={yieldData.id}
          yieldData={yieldData}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default YieldList;