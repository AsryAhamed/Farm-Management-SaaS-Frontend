import React from 'react';
import ActivityCard from './ActivityCard';
import EmptyState from '../common/EmptyState';
import Loading from '../common/Loading';
import { FiCalendar } from 'react-icons/fi';

const ActivityList = ({ activities, loading, onEdit, onDelete, onComplete, onAdd }) => {
  if (loading) {
    return <Loading text="Loading activities..." />;
  }

  if (!activities || activities.length === 0) {
    return (
      <EmptyState
        icon={FiCalendar}
        title="No activities scheduled"
        description="Create your first activity to get started"
        actionLabel="Add Activity"
        action={onAdd}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {activities.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onEdit={onEdit}
          onDelete={onDelete}
          onComplete={onComplete}
        />
      ))}
    </div>
  );
};

export default ActivityList;