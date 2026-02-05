import React from 'react';
import { FiCalendar, FiEdit, FiTrash2, FiCheck, FiClock, FiMapPin } from 'react-icons/fi';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, getDaysUntil, isToday, isPastDate } from '../../utils/helpers';
import { getStatusColor, getPriorityColor } from '../../utils/helpers';
import { ACTIVITY_TYPES } from '../../utils/constants';

const ActivityCard = ({ activity, onEdit, onDelete, onComplete }) => {
  const statusColor = getStatusColor(activity.status);
  const priorityColor = getPriorityColor(activity.priority);
  const activityType = ACTIVITY_TYPES.find(type => type.value === activity.activity_type);
  const icon = activityType?.icon || '📋';
  
  const daysUntil = getDaysUntil(activity.scheduled_date);
  const isDue = isToday(activity.scheduled_date);
  const isOverdue = isPastDate(activity.scheduled_date) && activity.status === 'pending';

  return (
    <Card hover className="group relative">
      {/* Priority Indicator */}
      {activity.priority === 'high' && (
        <div className="absolute top-0 right-0 w-2 h-full bg-red-500 rounded-r-xl" />
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <div className="text-3xl">{icon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {activity.title}
            </h3>
            <p className="text-sm text-gray-600 capitalize">
              {activity.activity_type?.replace('_', ' ')}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-1">
          <Badge variant={statusColor} size="sm">
            {activity.status}
          </Badge>
          <Badge variant={priorityColor} size="sm">
            {activity.priority}
          </Badge>
        </div>
      </div>

      {activity.description && (
        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
          {activity.description}
        </p>
      )}

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <FiMapPin size={14} className="mr-2" />
          <span className="truncate">
            {activity.crops?.crop_name} - {activity.farms?.name}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-600">
            <FiCalendar size={14} className="mr-2" />
            {formatDate(activity.scheduled_date)}
          </div>
          
          {activity.status === 'pending' && (
            <div className={`flex items-center font-medium ${
              isOverdue ? 'text-red-600' : isDue ? 'text-yellow-600' : 'text-gray-600'
            }`}>
              <FiClock size={14} className="mr-1" />
              {isOverdue ? (
                `${Math.abs(daysUntil)} days overdue`
              ) : isDue ? (
                'Due today'
              ) : (
                `In ${daysUntil} days`
              )}
            </div>
          )}

          {activity.status === 'completed' && activity.completed_date && (
            <span className="text-green-600 text-xs">
              ✓ {formatDate(activity.completed_date)}
            </span>
          )}
        </div>

        {activity.assigned_to && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Assigned to:</span>
            <span className="font-medium text-gray-900">{activity.assigned_to}</span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200">
        {activity.status === 'pending' && (
          <button
            onClick={() => onComplete(activity)}
            className="flex-1 btn btn-sm bg-green-600 text-white hover:bg-green-700"
          >
            <FiCheck size={16} className="mr-1" />
            Complete
          </button>
        )}
        <button
          onClick={() => onEdit(activity)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FiEdit size={18} className="text-gray-600" />
        </button>
        <button
          onClick={() => onDelete(activity)}
          className="p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <FiTrash2 size={18} className="text-red-600" />
        </button>
      </div>
    </Card>
  );
};

export default ActivityCard;