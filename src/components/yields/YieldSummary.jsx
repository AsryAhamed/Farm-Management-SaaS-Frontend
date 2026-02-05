import React from 'react';
import Card from '../common/Card';
import { formatCurrency, formatNumber } from '../../utils/helpers';
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';

const YieldSummary = ({ summary }) => {
  if (!summary) return null;

  const varianceColor = summary.variance >= 0 ? 'text-green-600' : 'text-red-600';
  const VarianceIcon = summary.variance >= 0 ? FiTrendingUp : FiTrendingDown;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Expected Yield</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatNumber(summary.expectedYield)} kg
            </p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <FiTrendingUp className="text-blue-600" size={24} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Actual Yield</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatNumber(summary.actualYield)} kg
            </p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <FiTrendingUp className="text-green-600" size={24} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Variance</p>
            <p className={`text-2xl font-bold ${varianceColor} flex items-center`}>
              <VarianceIcon className="mr-1" size={20} />
              {summary.variance > 0 ? '+' : ''}{summary.variance}%
            </p>
          </div>
          <div className={`w-12 h-12 ${summary.variance >= 0 ? 'bg-green-100' : 'bg-red-100'} rounded-lg flex items-center justify-center`}>
            <VarianceIcon className={summary.variance >= 0 ? 'text-green-600' : 'text-red-600'} size={24} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(summary.totalRevenue)}
            </p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <FiDollarSign className="text-green-600" size={24} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default YieldSummary;