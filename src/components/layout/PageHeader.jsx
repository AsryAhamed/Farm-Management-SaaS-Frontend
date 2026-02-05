import React from 'react';
import { FiChevronLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const PageHeader = ({
  title,
  subtitle,
  showBack = false,
  action,
  actionLabel,
  actionIcon,
  children,
}) => {
  const navigate = useNavigate();

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start space-x-4">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="mt-1 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiChevronLeft size={24} className="text-gray-700" />
            </button>
          )}
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
            )}
          </div>
        </div>

        {(action || children) && (
          <div className="flex items-center space-x-3">
            {children}
            {action && actionLabel && (
              <Button
                onClick={action}
                icon={actionIcon}
                variant="primary"
                className="farmer-button sm:btn"
              >
                {actionLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;