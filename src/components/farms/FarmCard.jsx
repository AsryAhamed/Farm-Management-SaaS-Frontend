import React from 'react';
import { FiMapPin, FiEdit, FiTrash2, FiEye } from 'react-icons/fi';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatNumber } from '../../utils/helpers';

const FarmCard = ({ farm, onView, onEdit, onDelete }) => {
  return (
    <Card hover className="group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {farm.name}
          </h3>
          {(farm.location || farm.district) && (
            <div className="flex items-center text-sm text-gray-600">
              <FiMapPin size={14} className="mr-1" />
              {[farm.location, farm.district].filter(Boolean).join(', ')}
            </div>
          )}
        </div>
        <Badge variant={farm.is_active ? 'success' : 'gray'}>
          {farm.is_active ? 'Active' : 'Inactive'}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        {farm.total_area_acres && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Area:</span>
            <span className="font-medium text-gray-900">
              {formatNumber(farm.total_area_acres, 2)} acres
            </span>
          </div>
        )}
        {farm.soil_type && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Soil:</span>
            <span className="font-medium text-gray-900 capitalize">
              {farm.soil_type.replace('_', ' ')}
            </span>
          </div>
        )}
        {farm.water_source && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Water:</span>
            <span className="font-medium text-gray-900 capitalize">
              {farm.water_source.replace('_', ' ')}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200">
        <button
          onClick={() => onView(farm)}
          className="flex-1 btn btn-sm btn-outline"
        >
          <FiEye size={16} className="mr-1" />
          View
        </button>
        <button
          onClick={() => onEdit(farm)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FiEdit size={18} className="text-gray-600" />
        </button>
        <button
          onClick={() => onDelete(farm)}
          className="p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <FiTrash2 size={18} className="text-red-600" />
        </button>
      </div>
    </Card>
  );
};

export default FarmCard;