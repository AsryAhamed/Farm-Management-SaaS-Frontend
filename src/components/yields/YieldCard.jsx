import React from 'react';
import { FiCalendar, FiEdit, FiTrash2, FiTrendingUp, FiDollarSign, FiMapPin } from 'react-icons/fi';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatCurrency, formatDate, formatNumber } from '../../utils/helpers';

const YieldCard = ({ yieldData, onEdit, onDelete }) => {
  const variance = yieldData.variance || 0;
  const isAboveExpected = variance >= 0;

  return (
    <Card hover className="group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FiTrendingUp className="text-green-600" size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {formatNumber(yieldData.actual_yield_kg)} kg
            </h3>
            <p className="text-sm text-gray-600">
              {yieldData.crops?.crop_name}
            </p>
            {yieldData.farms?.name && (
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <FiMapPin size={12} className="mr-1" />
                {yieldData.farms.name}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end space-y-1">
          {yieldData.quality_grade && (
            <Badge variant="success" size="sm">
              Grade {yieldData.quality_grade}
            </Badge>
          )}
          {variance !== 0 && (
            <Badge 
              variant={isAboveExpected ? 'success' : 'warning'} 
              size="sm"
            >
              {variance > 0 ? '+' : ''}{variance}%
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Harvest Date:</span>
          <span className="font-medium text-gray-900">
            {formatDate(yieldData.harvest_date)}
          </span>
        </div>

        {yieldData.sold_quantity_kg && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Sold:</span>
            <span className="font-medium text-gray-900">
              {formatNumber(yieldData.sold_quantity_kg)} kg
            </span>
          </div>
        )}

        {yieldData.price_per_kg_lkr && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Price/kg:</span>
            <span className="font-medium text-gray-900">
              {formatCurrency(yieldData.price_per_kg_lkr)}
            </span>
          </div>
        )}

        {yieldData.total_revenue_lkr && (
          <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
            <span className="text-gray-600 font-semibold">Total Revenue:</span>
            <span className="font-bold text-green-600 flex items-center">
              <FiDollarSign size={14} className="mr-1" />
              {formatCurrency(yieldData.total_revenue_lkr)}
            </span>
          </div>
        )}

        {yieldData.buyer_name && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Buyer:</span>
            <span className="font-medium text-gray-900 truncate ml-2">
              {yieldData.buyer_name}
            </span>
          </div>
        )}

        {yieldData.storage_location && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Storage:</span>
            <span className="font-medium text-gray-900 truncate ml-2">
              {yieldData.storage_location}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200">
        <button
          onClick={() => onEdit(yieldData)}
          className="flex-1 btn btn-sm btn-outline"
        >
          <FiEdit size={16} className="mr-1" />
          Edit
        </button>
        <button
          onClick={() => onDelete(yieldData)}
          className="p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <FiTrash2 size={18} className="text-red-600" />
        </button>
      </div>
    </Card>
  );
};

export default YieldCard;