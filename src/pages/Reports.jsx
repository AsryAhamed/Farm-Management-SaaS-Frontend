import React from 'react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/common/Card';
import { useLanguage } from '../context/LanguageContext';

const Reports = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        title={t('reports.title')}
        subtitle="View your farm analytics and reports"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title={t('reports.profitLoss')} hover>
          <p className="text-gray-600">View profit and loss analysis</p>
        </Card>
        
        <Card title={t('reports.seasonSummary')} hover>
          <p className="text-gray-600">Season-wise crop summary</p>
        </Card>
        
        <Card title={t('reports.expenseReport')} hover>
          <p className="text-gray-600">Detailed expense breakdown</p>
        </Card>
        
        <Card title={t('reports.yieldReport')} hover>
          <p className="text-gray-600">Yield analysis and trends</p>
        </Card>
      </div>
    </div>
  );
};

export default Reports;