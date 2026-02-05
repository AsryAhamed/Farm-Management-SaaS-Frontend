import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiMap, 
  FiCalendar, 
  FiDollarSign,
  FiTrendingUp,
  FiPlus,
  FiArrowRight
} from 'react-icons/fi';
import { GiWheat } from 'react-icons/gi';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import PageHeader from '../components/layout/PageHeader';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../context/LanguageContext';
import { dashboardAPI } from '../services/api';
// eslint-disable-next-line no-unused-vars
import { formatCurrency } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    totalFarms: 0,
    activeCrops: 0,
    upcomingActivities: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsData, activitiesData] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getRecentActivities(5),
      ]);

      setStats(statsData);
      setRecentActivities(activitiesData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  const statCards = [
    {
      title: t('dashboard.totalFarms'),
      value: stats.totalFarms,
      icon: FiMap,
      color: 'bg-blue-500',
      link: '/farms',
    },
    {
      title: t('dashboard.activeCrops'),
      value: stats.activeCrops,
      icon: GiWheat,
      color: 'bg-green-500',
      link: '/crops',
    },
    {
      title: t('dashboard.upcomingActivities'),
      value: stats.upcomingActivities,
      icon: FiCalendar,
      color: 'bg-yellow-500',
      link: '/activities',
    },
  ];

  return (
    <div>
      <PageHeader
        title={`${t('common.welcome')}, ${user?.full_name?.split(' ')[0] || 'Farmer'}!`}
        subtitle={t('dashboard.overview')}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link}>
              <Card hover className="stat-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="text-white" size={28} />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card title={t('dashboard.quickActions')} className="mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/farms">
            <Button variant="outline" fullWidth icon={FiMap}>
              {t('farms.addFarm')}
            </Button>
          </Link>
          <Link to="/crops">
            <Button variant="outline" fullWidth icon={GiWheat}>
              {t('crops.addCrop')}
            </Button>
          </Link>
          <Link to="/expenses">
            <Button variant="outline" fullWidth icon={FiDollarSign}>
              {t('expenses.addExpense')}
            </Button>
          </Link>
          <Link to="/activities">
            <Button variant="outline" fullWidth icon={FiCalendar}>
              {t('activities.addActivity')}
            </Button>
          </Link>
        </div>
      </Card>

      {/* Recent Activities */}
      <Card
        title={t('dashboard.recentActivities')}
        headerAction={
          <Link to="/activities" className="text-sm text-primary-600 hover:text-primary-700 flex items-center">
            {t('dashboard.viewAll')} <FiArrowRight className="ml-1" size={16} />
          </Link>
        }
      >
        {recentActivities.length > 0 ? (
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <FiCalendar className="text-primary-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.crops?.crop_name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{activity.scheduled_date}</p>
                  <span className={`badge badge-${activity.status === 'completed' ? 'success' : 'warning'}`}>
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">
            {t('activities.noActivities')}
          </p>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;