import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiMap, 
  FiDollarSign, 
  FiCalendar, 
  FiTrendingUp,
  FiBarChart2,
  FiX
} from 'react-icons/fi';
import { GiWheat } from 'react-icons/gi';
import { useLanguage } from '../../context/LanguageContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { t } = useLanguage();

  const menuItems = [
    { 
      path: '/dashboard', 
      label: t('dashboard.title'), 
      icon: FiHome 
    },
    { 
      path: '/farms', 
      label: t('farms.title'), 
      icon: FiMap 
    },
    { 
      path: '/crops', 
      label: t('crops.title'), 
      icon: GiWheat 
    },
    { 
      path: '/expenses', 
      label: t('expenses.title'), 
      icon: FiDollarSign 
    },
    { 
      path: '/activities', 
      label: t('activities.title'), 
      icon: FiCalendar 
    },
    { 
      path: '/yields', 
      label: t('yields.title'), 
      icon: FiTrendingUp 
    },
    { 
      path: '/reports', 
      label: t('reports.title'), 
      icon: FiBarChart2 
    },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-gray-200 
          transition-transform duration-300 ease-in-out z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          w-64 safe-top safe-bottom
        `}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header - Mobile Only */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <GiWheat className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-gray-900">FarmTrack</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiX size={24} className="text-gray-700" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg 
                    transition-all duration-200 mobile-touch-target
                    ${
                      active
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="bg-gradient-to-br from-primary-50 to-green-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 mb-1">
                {t('dashboard.weatherUpdate')}
              </p>
              <p className="text-xs text-gray-600">
                Check today's forecast
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;