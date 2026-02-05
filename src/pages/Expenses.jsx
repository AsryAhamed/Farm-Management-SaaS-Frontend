import React from 'react';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/common/Card';
import EmptyState from '../components/common/EmptyState';
import { useLanguage } from '../context/LanguageContext';

const Expenses = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        title={t('expenses.title')}
        subtitle={t('expenses.myExpenses')}
        actionLabel={t('expenses.addExpense')}
        actionIcon={FiPlus}
        action={() => console.log('Add expense')}
      />

      <Card>
        <EmptyState
          title={t('expenses.noExpenses')}
          actionLabel={t('expenses.addExpense')}
          action={() => console.log('Add expense')}
        />
      </Card>
    </div>
  );
};

export default Expenses;