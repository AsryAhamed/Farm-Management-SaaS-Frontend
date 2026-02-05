import React from 'react';
import { FiCalendar, FiEdit, FiTrash2, FiEye, FiMapPin } from 'react-icons/fi';
import { GiWheat } from 'react-icons/gi';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, formatNumber } from '../../utils/helpers';
import { getStatusColor } from '../../utils/helpers';

const CropCard = ({ crop, onView, onEdit, onDelete }) => {
  const statusColor = getStatusColor(crop.status);

  return (
    <Card hover className="group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <GiWheat className="text-green-600" size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
              {crop.crop_name}
            </h3>
            {crop.variety && (
              <p className="text-sm text-gray-600">
                Variety: {crop.variety}
              </p>
            )}
            {crop.farms?.name && (
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <FiMapPin size={12} className="mr-1" />
                {crop.farms.name}
              </div>
            )}
          </div>
        </div>
        <Badge variant={statusColor}>
          {crop.status}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        {crop.season_name && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Season:</span>
            <span className="font-medium text-gray-900">{crop.season_name}</span>
          </div>
        )}
        {crop.planted_area_acres && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Area:</span>
            <span className="font-medium text-gray-900">
              {formatNumber(crop.planted_area_acres, 2)} acres
            </span>
          </div>
        )}
        {crop.expected_yield_kg && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Expected Yield:</span>
            <span className="font-medium text-gray-900">
              {formatNumber(crop.expected_yield_kg)} kg
            </span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Start Date:</span>
          <span className="font-medium text-gray-900">
            {formatDate(crop.season_start_date)}
          </span>
        </div>
        {crop.season_end_date && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">End Date:</span>
            <span className="font-medium text-gray-900">
              {formatDate(crop.season_end_date)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200">
        <button
          onClick={() => onView(crop)}
          className="flex-1 btn btn-sm btn-outline"
        >
          <FiEye size={16} className="mr-1" />
          View
        </button>
        <button
          onClick={() => onEdit(crop)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FiEdit size={18} className="text-gray-600" />
        </button>
        <button
          onClick={() => onDelete(crop)}
          className="p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <FiTrash2 size={18} className="text-red-600" />
        </button>
      </div>
    </Card>
  );
};

export default CropCard;