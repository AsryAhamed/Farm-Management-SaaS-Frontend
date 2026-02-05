import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiMap, 
  FiCalendar, 
  FiBarChart2,
  FiMenu
} from 'react-icons/fi';
import { GiWheat } from 'react-icons/gi';

const MobileNav = () => {
  const navItems = [
    { path: '/dashboard', label: 'Home', icon: FiHome },
    { path: '/farms', label: 'Farms', icon: FiMap },
    { path: '/crops', label: 'Crops', icon: GiWheat },
    { path: '/activities', label: 'Activities', icon: FiCalendar },
    { path: '/reports', label: 'Reports', icon: FiBarChart2 },
  ];

  return (
    <nav className="mobile-nav lg:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `mobile-nav-item ${isActive ? 'active' : 'text-gray-600'}`
              }
            >
              <Icon size={22} />
              <span className="mt-1">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;