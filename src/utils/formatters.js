import { formatCurrency, formatDate, formatNumber } from './helpers';

/**
 * Format expense data for display
 */
export const formatExpense = (expense) => {
  return {
    ...expense,
    amountDisplay: formatCurrency(expense.amount_lkr),
    dateDisplay: formatDate(expense.expense_date),
    quantityDisplay: expense.quantity 
      ? `${formatNumber(expense.quantity, 2)} ${expense.unit || ''}`
      : '-',
  };
};

/**
 * Format yield data for display
 */
export const formatYield = (yieldData) => {
  return {
    ...yieldData,
    yieldDisplay: `${formatNumber(yieldData.actual_yield_kg)} kg`,
    revenueDisplay: formatCurrency(yieldData.total_revenue_lkr),
    priceDisplay: yieldData.price_per_kg_lkr 
      ? `${formatCurrency(yieldData.price_per_kg_lkr)}/kg`
      : '-',
    dateDisplay: formatDate(yieldData.harvest_date),
  };
};

/**
 * Format crop data for display
 */
export const formatCrop = (crop) => {
  return {
    ...crop,
    areaDisplay: crop.planted_area_acres 
      ? `${formatNumber(crop.planted_area_acres, 2)} acres`
      : '-',
    expectedYieldDisplay: crop.expected_yield_kg 
      ? `${formatNumber(crop.expected_yield_kg)} kg`
      : '-',
    startDateDisplay: formatDate(crop.season_start_date),
    endDateDisplay: formatDate(crop.season_end_date),
  };
};

/**
 * Format farm data for display
 */
export const formatFarm = (farm) => {
  return {
    ...farm,
    areaDisplay: farm.total_area_acres 
      ? `${formatNumber(farm.total_area_acres, 2)} acres`
      : '-',
    locationDisplay: [farm.location, farm.district, farm.province]
      .filter(Boolean)
      .join(', ') || '-',
  };
};

/**
 * Format activity data for display
 */
export const formatActivity = (activity) => {
  return {
    ...activity,
    scheduledDateDisplay: formatDate(activity.scheduled_date),
    completedDateDisplay: activity.completed_date 
      ? formatDate(activity.completed_date)
      : '-',
  };
};

/**
 * Format user data for display
 */
export const formatUser = (user) => {
  return {
    ...user,
    roleDisplay: user.role === 'admin' ? 'Administrator' : 'Farmer',
    joinedDisplay: formatDate(user.created_at),
  };
};

/**
 * Format weather data for display
 */
export const formatWeather = (weather) => {
  return {
    ...weather,
    temperatureDisplay: `${Math.round(weather.temperature)}°C`,
    humidityDisplay: `${Math.round(weather.humidity)}%`,
    windSpeedDisplay: `${Math.round(weather.windSpeed)} km/h`,
  };
};