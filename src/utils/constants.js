// App Configuration
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'FarmTrack';
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000;

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'farm_auth_token',
  USER: 'farm_user_data',
  LANGUAGE: 'farm_language',
  THEME: 'farm_theme',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  ITEMS_PER_PAGE_OPTIONS: [10, 20, 50, 100],
};

// Crop Types (Sri Lankan context)
export const CROP_TYPES = [
  { value: 'paddy', label: 'Paddy/Rice', labelSi: 'වී' },
  { value: 'vegetables', label: 'Vegetables', labelSi: 'එළවළු' },
  { value: 'fruits', label: 'Fruits', labelSi: 'පලතුරු' },
  { value: 'spices', label: 'Spices', labelSi: 'කුළුබඩු' },
  { value: 'coconut', label: 'Coconut', labelSi: 'පොල්' },
  { value: 'tea', label: 'Tea', labelSi: 'තේ' },
  { value: 'rubber', label: 'Rubber', labelSi: 'රබර්' },
  { value: 'other', label: 'Other', labelSi: 'වෙනත්' },
];

// Common Crop Varieties (Sri Lankan)
export const CROP_VARIETIES = {
  paddy: ['BG 300', 'BG 352', 'BG 358', 'BG 360', 'BG 366', 'BG 379-2', 'At 362', 'At 405'],
  vegetables: ['Tomato - Thilina', 'Tomato - KC-1', 'Beans', 'Cabbage', 'Carrot', 'Brinjal'],
  fruits: ['Banana - Ambul', 'Banana - Kolikuttu', 'Papaya', 'Mango', 'Pineapple'],
  spices: ['Pepper', 'Cinnamon', 'Cardamom', 'Cloves', 'Nutmeg'],
};

// Expense Types
export const EXPENSE_TYPES = [
  { value: 'seeds', label: 'Seeds', icon: '🌱', labelSi: 'බීජ' },
  { value: 'fertilizer', label: 'Fertilizer', icon: '🧪', labelSi: 'පොහොර' },
  { value: 'pesticide', label: 'Pesticide', icon: '🧴', labelSi: 'කෘමිනාශක' },
  { value: 'labor', label: 'Labor', icon: '👷', labelSi: 'කම්කරු' },
  { value: 'fuel', label: 'Fuel', icon: '⛽', labelSi: 'ඉන්ධන' },
  { value: 'transport', label: 'Transport', icon: '🚚', labelSi: 'ප්‍රවාහනය' },
  { value: 'equipment', label: 'Equipment', icon: '🔧', labelSi: 'උපකරණ' },
  { value: 'irrigation', label: 'Irrigation', icon: '💧', labelSi: 'ජලාපවහනය' },
  { value: 'other', label: 'Other', icon: '📦', labelSi: 'වෙනත්' },
];

// Activity Types
export const ACTIVITY_TYPES = [
  { value: 'sowing', label: 'Sowing/Planting', icon: '🌱', color: 'green', labelSi: 'බීජ පැළ කිරීම' },
  { value: 'fertilizing', label: 'Fertilizing', icon: '🧪', color: 'blue', labelSi: 'පොහොර යෙදීම' },
  { value: 'pesticide', label: 'Pesticide Application', icon: '🧴', color: 'purple', labelSi: 'කෘමිනාශක' },
  { value: 'watering', label: 'Watering/Irrigation', icon: '💧', color: 'cyan', labelSi: 'ජලය දීම' },
  { value: 'weeding', label: 'Weeding', icon: '🌿', color: 'lime', labelSi: 'වල් පැළෑටි ඉවත් කිරීම' },
  { value: 'harvesting', label: 'Harvesting', icon: '🌾', color: 'yellow', labelSi: 'අස්වනු නෙළීම' },
  { value: 'pruning', label: 'Pruning', icon: '✂️', color: 'red', labelSi: 'කප්පාදු කිරීම' },
  { value: 'other', label: 'Other', icon: '📋', color: 'gray', labelSi: 'වෙනත්' },
];

// Activity Status
export const ACTIVITY_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Activity Priority
export const ACTIVITY_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

// Crop Status
export const CROP_STATUS = {
  PLANNING: 'planning',
  ACTIVE: 'active',
  HARVESTED: 'harvested',
  FAILED: 'failed',
};

// Payment Methods
export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash', labelSi: 'මුදල්' },
  { value: 'bank_transfer', label: 'Bank Transfer', labelSi: 'බැංකු මාරු කිරීම' },
  { value: 'credit', label: 'Credit', labelSi: 'ණය' },
  { value: 'mobile_payment', label: 'Mobile Payment', labelSi: 'ජංගම ගෙවීම' },
];

// Quality Grades
export const QUALITY_GRADES = [
  { value: 'A', label: 'Grade A - Premium', labelSi: 'ශ්‍රේණිය A' },
  { value: 'B', label: 'Grade B - Good', labelSi: 'ශ්‍රේණිය B' },
  { value: 'C', label: 'Grade C - Average', labelSi: 'ශ්‍රේණිය C' },
];

// Sri Lankan Districts
export const DISTRICTS = [
  { value: 'Colombo', label: 'Colombo', province: 'Western' },
  { value: 'Gampaha', label: 'Gampaha', province: 'Western' },
  { value: 'Kalutara', label: 'Kalutara', province: 'Western' },
  { value: 'Kandy', label: 'Kandy', province: 'Central' },
  { value: 'Matale', label: 'Matale', province: 'Central' },
  { value: 'Nuwara Eliya', label: 'Nuwara Eliya', province: 'Central' },
  { value: 'Galle', label: 'Galle', province: 'Southern' },
  { value: 'Matara', label: 'Matara', province: 'Southern' },
  { value: 'Hambantota', label: 'Hambantota', province: 'Southern' },
  { value: 'Jaffna', label: 'Jaffna', province: 'Northern' },
  { value: 'Kilinochchi', label: 'Kilinochchi', province: 'Northern' },
  { value: 'Mannar', label: 'Mannar', province: 'Northern' },
  { value: 'Vavuniya', label: 'Vavuniya', province: 'Northern' },
  { value: 'Mullaitivu', label: 'Mullaitivu', province: 'Northern' },
  { value: 'Batticaloa', label: 'Batticaloa', province: 'Eastern' },
  { value: 'Ampara', label: 'Ampara', province: 'Eastern' },
  { value: 'Trincomalee', label: 'Trincomalee', province: 'Eastern' },
  { value: 'Kurunegala', label: 'Kurunegala', province: 'North Western' },
  { value: 'Puttalam', label: 'Puttalam', province: 'North Western' },
  { value: 'Anuradhapura', label: 'Anuradhapura', province: 'North Central' },
  { value: 'Polonnaruwa', label: 'Polonnaruwa', province: 'North Central' },
  { value: 'Badulla', label: 'Badulla', province: 'Uva' },
  { value: 'Moneragala', label: 'Moneragala', province: 'Uva' },
  { value: 'Ratnapura', label: 'Ratnapura', province: 'Sabaragamuwa' },
  { value: 'Kegalle', label: 'Kegalle', province: 'Sabaragamuwa' },
];

// Provinces
export const PROVINCES = [
  { value: 'Western', label: 'Western Province', labelSi: 'බස්නාහිර පළාත' },
  { value: 'Central', label: 'Central Province', labelSi: 'මධ්‍යම පළාත' },
  { value: 'Southern', label: 'Southern Province', labelSi: 'දකුණු පළාත' },
  { value: 'Northern', label: 'Northern Province', labelSi: 'උතුරු පළාත' },
  { value: 'Eastern', label: 'Eastern Province', labelSi: 'නැගෙනහිර පළාත' },
  { value: 'North Western', label: 'North Western Province', labelSi: 'වයඹ පළාත' },
  { value: 'North Central', label: 'North Central Province', labelSi: 'උතුරු මැද පළාත' },
  { value: 'Uva', label: 'Uva Province', labelSi: 'ඌව පළාත' },
  { value: 'Sabaragamuwa', label: 'Sabaragamuwa Province', labelSi: 'සබරගමුව පළාත' },
];

// Soil Types
export const SOIL_TYPES = [
  { value: 'sandy', label: 'Sandy Soil' },
  { value: 'clay', label: 'Clay Soil' },
  { value: 'loam', label: 'Loam Soil' },
  { value: 'sandy_loam', label: 'Sandy Loam' },
  { value: 'clay_loam', label: 'Clay Loam' },
  { value: 'red_soil', label: 'Red Soil' },
  { value: 'laterite', label: 'Laterite' },
  { value: 'other', label: 'Other' },
];

// Water Sources
export const WATER_SOURCES = [
  { value: 'well', label: 'Well' },
  { value: 'tube_well', label: 'Tube Well' },
  { value: 'reservoir', label: 'Reservoir/Tank' },
  { value: 'river', label: 'River' },
  { value: 'rain_fed', label: 'Rain Fed' },
  { value: 'irrigation_canal', label: 'Irrigation Canal' },
  { value: 'drip_irrigation', label: 'Drip Irrigation' },
  { value: 'sprinkler', label: 'Sprinkler System' },
  { value: 'other', label: 'Other' },
];

// Weather Conditions
export const WEATHER_CONDITIONS = {
  SUNNY: 'sunny',
  PARTLY_CLOUDY: 'partly_cloudy',
  CLOUDY: 'cloudy',
  RAINY: 'rainy',
  HEAVY_RAIN: 'heavy_rain',
  THUNDERSTORM: 'thunderstorm',
  WINDY: 'windy',
  MISTY: 'misty',
};

// Weather Alert Types
export const WEATHER_ALERT_TYPES = {
  HEAVY_RAIN: 'heavy_rain',
  DROUGHT: 'drought',
  STORM: 'storm',
  FROST: 'frost',
  HEAT: 'heat',
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_LONG: 'MMMM dd, yyyy',
  DISPLAY_SHORT: 'MM/dd/yyyy',
  INPUT: 'yyyy-MM-dd',
  DATETIME: 'MMM dd, yyyy HH:mm',
  TIME: 'HH:mm',
};

// Chart Colors
export const CHART_COLORS = {
  PRIMARY: '#22c55e',
  SECONDARY: '#eab308',
  SUCCESS: '#10b981',
  DANGER: '#ef4444',
  WARNING: '#f59e0b',
  INFO: '#3b82f6',
  GRAY: '#6b7280',
};

// Status Colors
export const STATUS_COLORS = {
  pending: 'yellow',
  in_progress: 'blue',
  completed: 'green',
  cancelled: 'red',
  active: 'green',
  harvested: 'purple',
  failed: 'red',
  planning: 'gray',
};

// Currency
export const CURRENCY = {
  SYMBOL: 'Rs.',
  CODE: 'LKR',
  DECIMAL_PLACES: 2,
};

// Measurement Units
export const UNITS = {
  AREA: [
    { value: 'acres', label: 'Acres' },
    { value: 'hectares', label: 'Hectares' },
    { value: 'perches', label: 'Perches' },
  ],
  WEIGHT: [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'g', label: 'Grams (g)' },
    { value: 'mt', label: 'Metric Tons (MT)' },
    { value: 'lbs', label: 'Pounds (lbs)' },
  ],
  VOLUME: [
    { value: 'liters', label: 'Liters (L)' },
    { value: 'ml', label: 'Milliliters (ml)' },
    { value: 'gallons', label: 'Gallons' },
  ],
  LENGTH: [
    { value: 'meters', label: 'Meters (m)' },
    { value: 'cm', label: 'Centimeters (cm)' },
    { value: 'feet', label: 'Feet (ft)' },
  ],
  TIME: [
    { value: 'days', label: 'Days' },
    { value: 'hours', label: 'Hours' },
    { value: 'months', label: 'Months' },
  ],
};

// Navigation Menu Items
export const MENU_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: 'FiHome', labelSi: 'උපකරණ පුවරුව' },
  { path: '/farms', label: 'Farms', icon: 'FiMap', labelSi: 'ගොවිපල' },
  { path: '/crops', label: 'Crops', icon: 'GiWheat', labelSi: 'බෝග' },
  { path: '/expenses', label: 'Expenses', icon: 'FiDollarSign', labelSi: 'වියදම්' },
  { path: '/activities', label: 'Activities', icon: 'FiCalendar', labelSi: 'ක්‍රියාකාරකම්' },
  { path: '/yields', label: 'Yields', icon: 'FiTrendingUp', labelSi: 'අස්වැන්න' },
  { path: '/reports', label: 'Reports', icon: 'FiBarChart2', labelSi: 'වාර්තා' },
];

// User Roles
export const USER_ROLES = {
  FARMER: 'farmer',
  ADMIN: 'admin',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: 'Created successfully',
  UPDATED: 'Updated successfully',
  DELETED: 'Deleted successfully',
  SAVED: 'Saved successfully',
  LOGIN: 'Login successful',
  LOGOUT: 'Logout successful',
  REGISTER: 'Registration successful',
};

// Languages
export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල' },
];

// Regular Expressions
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^(?:\+94|0)?[1-9]\d{8}$/,
  DECIMAL: /^\d+(\.\d{1,2})?$/,
  POSITIVE_NUMBER: /^[1-9]\d*$/,
};