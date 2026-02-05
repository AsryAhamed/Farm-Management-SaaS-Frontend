import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, getDaysUntil } from '../../utils/helpers';
import { FiCalendar, FiAlertCircle } from 'react-icons/fi';
// eslint-disable-next-line no-unused-vars
import { getStatusColor, getPriorityColor } from '../../utils/helpers';

const UpcomingActivities = ({ activities, onViewAll }) => {
  if (!activities || activities.length === 0) {
    return null;
  }

  return (
    <Card 
      title="Upcoming Activities" 
      className="mb-6"
      headerAction={
        onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View All
          </button>
        )
      }
    >
      <div className="space-y-3">
        {activities.slice(0, 5).map((activity) => {
          const daysUntil = getDaysUntil(activity.scheduled_date);
          const isOverdue = daysUntil < 0;
          const isDueToday = daysUntil === 0;

          return (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-gray-900 truncate">
                    {activity.title}
                  </h4>
                  {activity.priority === 'high' && (
                    <FiAlertCircle className="text-red-500 flex-shrink-0" size={16} />
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">
                  {activity.crops?.crop_name} - {activity.farms?.name}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <FiCalendar size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-600">
                    {formatDate(activity.scheduled_date)}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col items-end space-y-1 ml-4">
                <Badge 
                  variant={isOverdue ? 'danger' : isDueToday ? 'warning' : 'info'}
                  size="sm"
                >
                  {isOverdue ? (
                    `${Math.abs(daysUntil)}d overdue`
                  ) : isDueToday ? (
                    'Today'
                  ) : (
                    `${daysUntil}d`
                  )}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default UpcomingActivities;