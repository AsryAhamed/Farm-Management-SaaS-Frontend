// eslint-disable-next-line no-unused-vars
import { formatCurrency, formatDate, formatNumber } from '../utils/helpers';

/**
 * Export Service - For exporting data to CSV/JSON
 */
class ExportService {
  // Export expenses to CSV
  exportExpensesToCSV(expenses) {
    const headers = [
      'Date',
      'Type',
      'Description',
      'Amount (LKR)',
      'Quantity',
      'Unit',
      'Vendor',
      'Payment Method',
      'Crop',
      'Farm'
    ];

    const rows = expenses.map(expense => [
      formatDate(expense.expense_date),
      expense.expense_type,
      expense.description || '-',
      expense.amount_lkr,
      expense.quantity || '-',
      expense.unit || '-',
      expense.vendor_name || '-',
      expense.payment_method || '-',
      expense.crops?.crop_name || '-',
      expense.farms?.name || '-'
    ]);

    return this.generateCSV(headers, rows, 'expenses.csv');
  }

  // Export yields to CSV
  exportYieldsToCSV(yields) {
    const headers = [
      'Harvest Date',
      'Crop',
      'Actual Yield (kg)',
      'Quality Grade',
      'Sold Quantity (kg)',
      'Price per kg (LKR)',
      'Total Revenue (LKR)',
      'Buyer',
      'Farm'
    ];

    const rows = yields.map(yieldData => [
      formatDate(yieldData.harvest_date),
      yieldData.crops?.crop_name || '-',
      yieldData.actual_yield_kg,
      yieldData.quality_grade || '-',
      yieldData.sold_quantity_kg || '-',
      yieldData.price_per_kg_lkr || '-',
      yieldData.total_revenue_lkr || '-',
      yieldData.buyer_name || '-',
      yieldData.farms?.name || '-'
    ]);

    return this.generateCSV(headers, rows, 'yields.csv');
  }

  // Export activities to CSV
  exportActivitiesToCSV(activities) {
    const headers = [
      'Scheduled Date',
      'Activity Type',
      'Title',
      'Description',
      'Status',
      'Priority',
      'Completed Date',
      'Crop',
      'Farm'
    ];

    const rows = activities.map(activity => [
      formatDate(activity.scheduled_date),
      activity.activity_type,
      activity.title,
      activity.description || '-',
      activity.status,
      activity.priority,
      activity.completed_date ? formatDate(activity.completed_date) : '-',
      activity.crops?.crop_name || '-',
      activity.farms?.name || '-'
    ]);

    return this.generateCSV(headers, rows, 'activities.csv');
  }

  // Export crops to CSV
  exportCropsToCSV(crops) {
    const headers = [
      'Crop Name',
      'Type',
      'Variety',
      'Season Name',
      'Start Date',
      'End Date',
      'Area (acres)',
      'Expected Yield (kg)',
      'Status',
      'Farm'
    ];

    const rows = crops.map(crop => [
      crop.crop_name,
      crop.crop_type || '-',
      crop.variety || '-',
      crop.season_name || '-',
      formatDate(crop.season_start_date),
      crop.season_end_date ? formatDate(crop.season_end_date) : '-',
      crop.planted_area_acres || '-',
      crop.expected_yield_kg || '-',
      crop.status,
      crop.farms?.name || '-'
    ]);

    return this.generateCSV(headers, rows, 'crops.csv');
  }

  // Export profit/loss report to CSV
  exportProfitLossToCSV(data) {
    const headers = [
      'Crop Name',
      'Season',
      'Total Expenses (LKR)',
      'Total Revenue (LKR)',
      'Net Profit (LKR)',
      'Profit Margin (%)',
      'Farm'
    ];

    const rows = data.map(item => {
      const profitMargin = item.totalRevenue > 0
        ? ((item.netProfit / item.totalRevenue) * 100).toFixed(2)
        : 0;

      return [
        item.cropName,
        item.seasonName || '-',
        item.totalExpenses,
        item.totalRevenue,
        item.netProfit,
        profitMargin,
        item.farmName || '-'
      ];
    });

    return this.generateCSV(headers, rows, 'profit-loss-report.csv');
  }

  // Generate CSV file and trigger download
  generateCSV(headers, rows, filename) {
    const csvContent = [
      headers.join(','),
      ...rows.map(row => 
        row.map(cell => {
          // Escape commas and quotes in cell content
          const cellStr = String(cell);
          if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
            return `"${cellStr.replace(/"/g, '""')}"`;
          }
          return cellStr;
        }).join(',')
      )
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return true;
  }

  // Export to JSON
  exportToJSON(data, filename) {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return true;
  }
}

export default new ExportService();