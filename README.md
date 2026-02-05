# 🌾 AgriManage - Agriculture Farm Management SaaS

A production-ready, mobile-first farm management system built for Sri Lankan farmers. Track crops, expenses, yields, and get weather alerts - all in one simple platform.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.x-blue.svg)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [User Roles](#user-roles)
- [Internationalization](#internationalization)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Functionality
- 🔐 **Secure Authentication** - JWT-based auth with role management
- 🏡 **Farm Management** - Create and manage multiple farms
- 🌱 **Crop Tracking** - Monitor crop types, seasons, and growth stages
- 💰 **Expense Tracking** - Record fertilizer, labor, fuel, and transport costs
- 📅 **Activity Calendar** - Automated reminders for sowing, fertilizing, and harvesting
- 📊 **Yield Analysis** - Compare expected vs actual yields
- 💵 **Profit/Loss Reports** - Season-wise financial summaries
- 🌤️ **Weather Alerts** - Real-time weather data integration
- 🌍 **Multi-language** - English and Sinhala (සිංහල) support

### UX Highlights
- 📱 Mobile-first responsive design
- 🎨 Agricultural theme with intuitive icons
- ☀️ Optimized for outdoor sunlight visibility
- 🖱️ Large touch-friendly buttons
- ⚡ Fast loading with minimal data usage
- ♿ Accessible color contrasts and readable fonts

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form validation
- **Recharts** - Data visualization
- **i18next** - Internationalization

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Supabase** - PostgreSQL database + Auth
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Database
- **PostgreSQL** (via Supabase)
- Row-level security (RLS)
- Automated backups
- Real-time subscriptions

### DevOps
- **Vercel** - Frontend hosting (recommended)
- **Render/Railway** - Backend API hosting
- **GitHub Actions** - CI/CD (optional)

---

## 📁 Project Structure

```
agrimanage/
├── frontend/                 # React + Vite application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── api/             # API client & endpoints
│   │   ├── components/      # Reusable UI components
│   │   │   ├── common/      # Buttons, cards, modals
│   │   │   ├── dashboard/   # Dashboard widgets
│   │   │   ├── farms/       # Farm-related components
│   │   │   ├── crops/       # Crop management
│   │   │   ├── expenses/    # Expense tracking
│   │   │   └── reports/     # Analytics & reports
│   │   ├── contexts/        # React contexts (Auth, Language)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Route pages
│   │   ├── locales/         # i18n translations
│   │   ├── utils/           # Helper functions
│   │   ├── App.jsx          # Root component
│   │   └── main.jsx         # Entry point
│   ├── .env.example         # Environment variables template
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── config/          # Database & app configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth, validation, error handling
│   │   ├── models/          # Database models/queries
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Express app setup
│   ├── database/
│   │   ├── schema.sql       # Database schema
│   │   └── seed.sql         # Sample data
│   ├── .env.example         # Environment variables template
│   ├── package.json
│   └── README.md
│
├── docs/                     # Documentation
│   ├── API.md               # API endpoints reference
│   ├── DATABASE.md          # Database schema details
│   └── DEPLOYMENT.md        # Deployment guides
│
└── README.md                # This file
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **npm** >= 9.0.0 or **yarn** >= 1.22.0
- **Git** ([Download](https://git-scm.com/))
- **Supabase Account** ([Sign up](https://supabase.com/))

Optional but recommended:
- **Postman** or **Insomnia** (API testing)
- **VS Code** with extensions: ESLint, Prettier, Tailwind CSS IntelliSense

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/agrimanage.git
cd agrimanage
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## ⚙️ Configuration

### Frontend Environment Variables

Create `frontend/.env`:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Supabase Configuration (for direct client access if needed)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Weather API (Optional - OpenWeatherMap)
VITE_WEATHER_API_KEY=your-openweathermap-api-key

# App Configuration
VITE_APP_NAME=AgriManage
VITE_DEFAULT_LANGUAGE=en
```

### Backend Environment Variables

Create `backend/.env`:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_VERSION=v1

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Supabase Database
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
DATABASE_URL=postgresql://postgres:[password]@db.[project].supabase.co:5432/postgres

# JWT Configuration
JWT_SECRET=your-super-secure-jwt-secret-min-32-chars
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# Bcrypt
BCRYPT_ROUNDS=10

# Weather API (Optional)
WEATHER_API_KEY=your-openweathermap-api-key
WEATHER_API_URL=https://api.openweathermap.org/data/2.5

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload (if using local storage)
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
```

---

## 🗄️ Database Setup

### 1. Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click **"New Project"**
3. Fill in project details and create

### 2. Run Database Schema

Execute the SQL from `backend/database/schema.sql` in Supabase SQL Editor:

```bash
# Copy schema to clipboard
cat backend/database/schema.sql
```

Then paste and run in Supabase:
1. Go to **SQL Editor** in Supabase dashboard
2. Click **"New Query"**
3. Paste the schema SQL
4. Click **"Run"**

### 3. Seed Sample Data (Optional)

```bash
# Run seed data
cat backend/database/seed.sql
```

Execute in Supabase SQL Editor the same way.

### 4. Set Up Row Level Security (RLS)

RLS policies are included in the schema. They ensure:
- Users can only access their own data
- Admins have full access
- Public read access for reference tables (crop types, etc.)

### 5. Get Database Credentials

From Supabase Dashboard:
1. **Project Settings** → **API**
2. Copy `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`
3. **Project Settings** → **Database**
4. Copy connection string for `DATABASE_URL`

---

## 🏃 Running the Application

### Development Mode

**Option 1: Run Both Concurrently (Recommended)**

From project root:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Option 2: Using npm-run-all (if configured)**

```bash
# From project root
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api/docs

### Production Build

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
npm run preview
```

---

## 📚 API Documentation

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-api.com/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "SecurePass123!",
  "full_name": "John Doe",
  "phone": "+94771234567",
  "role": "farmer"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "email": "farmer@example.com",
    "role": "farmer"
  }
}
```

### Protected Endpoints (Require Bearer Token)

```http
Authorization: Bearer {your-jwt-token}
```

#### Farm Management

```http
GET    /api/farms              # List all farms
POST   /api/farms              # Create farm
GET    /api/farms/:id          # Get farm details
PUT    /api/farms/:id          # Update farm
DELETE /api/farms/:id          # Delete farm
```

#### Crop Management

```http
GET    /api/crops              # List crops
POST   /api/crops              # Add crop
GET    /api/crops/:id          # Crop details
PUT    /api/crops/:id          # Update crop
DELETE /api/crops/:id          # Delete crop
GET    /api/crops/:id/timeline # Crop activity timeline
```

#### Expense Tracking

```http
GET    /api/expenses           # List expenses
POST   /api/expenses           # Add expense
PUT    /api/expenses/:id       # Update expense
DELETE /api/expenses/:id       # Delete expense
GET    /api/expenses/summary   # Expense summary
```

#### Yield Management

```http
POST   /api/yields             # Record yield
GET    /api/yields/crop/:id   # Yields for a crop
PUT    /api/yields/:id         # Update yield
```

#### Reports & Analytics

```http
GET    /api/reports/profit-loss?season_id={id}
GET    /api/reports/crop-performance?farm_id={id}
GET    /api/reports/expense-breakdown?farm_id={id}&period={month}
```

#### Weather

```http
GET    /api/weather?lat={latitude}&lon={longitude}
GET    /api/weather/forecast?location={city}
```

**Full API documentation**: See `docs/API.md`

---

## 🚢 Deployment

### Frontend Deployment (Vercel - Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [Vercel](https://vercel.com/)
   - Click **"New Project"**
   - Import your GitHub repository
   - Set root directory to `frontend`
   - Add environment variables from `.env`
   - Click **"Deploy"**

3. **Configure Build Settings**
   ```
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

### Backend Deployment (Render/Railway)

#### Option 1: Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect GitHub repository
4. Configure:
   ```
   Name: agrimanage-api
   Environment: Node
   Region: Singapore (closest to Sri Lanka)
   Branch: main
   Root Directory: backend
   Build Command: npm install
   Start Command: npm start
   ```
5. Add environment variables from `.env`
6. Click **"Create Web Service"**

#### Option 2: Railway

1. Go to [Railway](https://railway.app/)
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select repository and configure:
   ```
   Root Directory: backend
   Start Command: npm start
   ```
4. Add environment variables
5. Deploy

### Database (Supabase)

Supabase is already cloud-hosted, no additional deployment needed!

### Post-Deployment

1. Update `VITE_API_BASE_URL` in frontend env to your backend URL
2. Update `FRONTEND_URL` in backend env to your frontend URL
3. Test all API endpoints
4. Enable HTTPS (both Vercel and Render provide free SSL)

---

## 👥 User Roles

### Farmer (Default)
- Create and manage own farms
- Add crops and track activities
- Record expenses and yields
- View reports and analytics
- Access weather data

### Admin
- All farmer permissions
- View all users and farms
- Manage system settings
- Access admin dashboard
- Generate system-wide reports

**Default Admin Account** (after seeding):
```
Email: admin@agrimanage.com
Password: Admin123!
```

---

## 🌍 Internationalization

The app supports English and Sinhala (සිංහල).

### Adding/Editing Translations

Edit translation files in `frontend/src/locales/`:

**en/translation.json**
```json
{
  "dashboard": {
    "title": "Dashboard",
    "welcome": "Welcome back, {{name}}"
  }
}
```

**si/translation.json**
```json
{
  "dashboard": {
    "title": "උපකරණ පුවරුව",
    "welcome": "ආයුබෝවන්, {{name}}"
  }
}
```

### Using Translations in Components

```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return <h1>{t('dashboard.title')}</h1>;
}
```

### Language Switcher

Already implemented in the navbar. Users can toggle between languages with one click.

---

## 🧪 Testing

### Run Frontend Tests
```bash
cd frontend
npm run test
```

### Run Backend Tests
```bash
cd backend
npm run test
```

### API Testing with Postman

Import the Postman collection from `docs/AgriManage.postman_collection.json`

---

## 🔒 Security Best Practices

✅ **Implemented:**
- JWT authentication with secure secrets
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Rate limiting
- SQL injection prevention (parameterized queries)
- XSS protection
- HTTPS enforcement in production
- Row-level security in database

⚠️ **Additional Recommendations:**
- Enable Supabase email verification
- Implement 2FA for admin accounts
- Regular security audits
- Keep dependencies updated
- Use environment-specific secrets
- Monitor API rate limits
- Implement CAPTCHA for signup

---

## 📊 Performance Optimization

- **Code splitting** with React lazy loading
- **Image optimization** with WebP format
- **Caching** with service workers (PWA ready)
- **Database indexing** on frequently queried fields
- **CDN** for static assets via Vercel
- **Gzip compression** enabled
- **Minimal bundle size** with tree-shaking

---

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend database connection fails
- Verify `DATABASE_URL` in `.env`
- Check Supabase project is active
- Ensure IP is whitelisted in Supabase settings (disable if testing locally)

### CORS errors
- Check `FRONTEND_URL` in backend `.env`
- Verify CORS middleware configuration in `server.js`

### Authentication issues
- Ensure `JWT_SECRET` is set and same across deployments
- Check token expiry in browser DevTools → Application → Local Storage
- Verify Supabase RLS policies

---

## 📖 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Guide](https://vitejs.dev/)

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**Coding Standards:**
- Use ESLint and Prettier
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation
- Write tests for new features

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Authors

**Your Name / Team**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: contact@agrimanage.com

---

## 🙏 Acknowledgments

- Sri Lankan farmer communities for valuable feedback
- OpenWeatherMap for weather API
- Supabase for excellent BaaS platform
- Tailwind CSS for beautiful utilities
- All open-source contributors

---

## 📞 Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/yourusername/agrimanage/issues)
- **Email**: support@agrimanage.com
- **Discord**: [Join our community](https://discord.gg/agrimanage)

---

## 🗺️ Roadmap

### v1.0 (Current - MVP)
- ✅ Core farm management
- ✅ Expense tracking
- ✅ Yield monitoring
- ✅ Basic reports

### v1.1 (Q2 2026)
- 📱 Mobile apps (React Native)
- 🌾 Crop disease detection (AI)
- 📸 Image upload for crops
- 💬 Farmer community forum

### v1.2 (Q3 2026)
- 🤖 AI-powered yield predictions
- 📈 Market price integration
- 🚜 Equipment tracking
- 📦 Inventory management

### v2.0 (Q4 2026)
- 🛰️ Satellite imagery integration
- 🌡️ IoT sensor support
- 📊 Advanced analytics & ML
- 🌐 Multi-country support

---

## 💚 Support the Project

If this project helps your farming business, consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting features
- 📢 Sharing with other farmers
- ☕ [Buy us a coffee](https://buymeacoffee.com/agrimanage)

---

<div align="center">

**Built with ❤️ for Sri Lankan farmers**

🌾 Happy Farming! 🌾

</div>