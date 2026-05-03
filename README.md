# Job Application Tracker

A production-ready frontend application for managing and tracking job applications. Built with React, Redux Toolkit, and Tailwind CSS.

## 🚀 Features

- **Authentication**: Frontend-only login/logout with localStorage persistence
- **Dashboard**: Visual overview with stats cards and charts
- **Application Management**: Full CRUD operations for job applications
- **Search & Filter**: Debounced search, status filtering, and sorting
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Charts**: Visual representation of application data with Recharts
- **Data Persistence**: All data stored in localStorage (no API required)
- **Error Handling**: Error boundary and form validation
- **Protected Routes**: Route protection for authenticated users

## 📋 Project Structure

```
src/
├── components/          # Reusable components
│   ├── ErrorBoundary.jsx
│   ├── Navigation.jsx
│   ├── StatusBadge.jsx
│   ├── Card.jsx
│   ├── StatCard.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── SearchBar.jsx
│   ├── ApplicationForm.jsx
│   ├── Chart.jsx
│   ├── ProtectedRoute.jsx
│   └── index.js
├── pages/               # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Applications.jsx
│   ├── AddApplication.jsx
│   ├── EditApplication.jsx
│   ├── ApplicationDetails.jsx
│   ├── NotFound.jsx
│   └── index.js
├── redux/               # Redux store and slices
│   ├── store.js
│   └── slices/
│       ├── authSlice.js
│       ├── applicationsSlice.js
│       └── themeSlice.js
├── hooks/               # Custom React hooks
│   └── useApplications.js
├── utils/               # Utility functions
│   ├── constants.js
│   ├── debounce.js
│   ├── validation.js
│   └── helpers.js
├── data/                # Mock data
│   └── mockApplications.json
├── App.jsx
├── main.jsx
└── index.css
```

## 🛠 Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **date-fns** - Date formatting

## 📦 Installation

1. **Clone or download the project**

   ```bash
   cd "Sem2 Capstone Project"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

4. **Build for production**

   ```bash
   npm run build
   ```

## 🔐 Authentication

The app uses frontend-only authentication with demo credentials:

- **Email**: Any valid email format
- **Password**: Any password with minimum 6 characters

Your session is stored in localStorage and persists across page refreshes.

## 📊 Mock Data

The application comes with 20 pre-loaded mock job applications. On first load, this data is automatically imported into localStorage. You can then:

- Add new applications
- Edit existing applications
- Delete applications
- Filter by status
- Search by company or role
- Sort by date, company, or status

All changes are saved to localStorage automatically.

## 🎨 UI Features

### Status Badges
- **Applied** - Blue
- **Interview** - Yellow
- **Offer** - Green
- **Rejected** - Red

### Dashboard
- Summary cards showing application counts
- Pie chart for status distribution
- Bar chart for applications over time
- Recent applications table

### Applications List
- Paginated table (10 items per page)
- Search with debounce (300ms)
- Filter by status
- Sort by date, company, or status
- Quick actions (View, Edit, Delete)

### Dark Mode
- Toggle via navigation bar
- Preference saved in localStorage
- Applied to all components

## 🔧 Key Functionalities

### Search
Debounced search (300ms) that filters applications by company name or role.

### Filter
Filter applications by:
- All statuses
- Applied
- Interview
- Offer
- Rejected

### Sort
Sort applications by:
- Date Applied (latest/oldest)
- Company Name (A-Z)
- Status

### Pagination
Client-side pagination with:
- 10 items per page
- Previous/Next navigation
- Page number buttons
- Total items display

### Form Validation
- Required field validation
- Email format validation
- Error messages for each field
- Real-time error clearing

## 💾 Data Storage

All application data is stored in localStorage under the key `applications`. The structure includes:

```json
{
  "id": "string",
  "companyName": "string",
  "role": "string",
  "status": "Applied|Interview|Offer|Rejected",
  "dateApplied": "YYYY-MM-DD",
  "location": "string",
  "notes": "string"
}
```

User session is stored under the key `user`.
Theme preference is stored under the key `darkMode`.

## 🚀 Performance Optimizations

- **Lazy Loading**: Chart component uses React.lazy + Suspense
- **Memoization**: useMemo for filtered/paginated data, useCallback for handlers
- **Debounced Search**: 300ms debounce on search input
- **Efficient Re-renders**: Redux selectors prevent unnecessary component updates

## 📝 Available Routes

| Route | Description | Protected |
|-------|-------------|-----------|
| `/` | Home/Landing page | No |
| `/login` | Login page | No |
| `/dashboard` | Dashboard with stats and charts | Yes |
| `/applications` | List all applications | Yes |
| `/add-application` | Add new application | Yes |
| `/edit-application/:id` | Edit application | Yes |
| `/application/:id` | View application details | Yes |
| `*` | 404 Not Found | No |

## 🎯 How to Use

### 1. Login
- Visit the app and click "Get Started"
- Enter any valid email and password (min 6 chars)
- Click "Sign In"

### 2. View Dashboard
- See overview of all applications
- View charts and statistics
- See recent applications

### 3. Manage Applications
- Go to "Applications" page
- Use search, filter, and sort options
- Click "View" to see full details
- Click "Edit" to modify an application
- Click "Delete" to remove an application
- Click "+ New Application" to add a new one

### 4. Toggle Dark Mode
- Click the moon/sun icon in the navigation
- Your preference is saved automatically

## 🐛 Error Handling

- **Error Boundary**: Catches unexpected errors and shows fallback UI
- **Form Validation**: Validates all inputs before submission
- **Route Protection**: Unauthorized users redirected to login
- **404 Handling**: Non-existent routes show custom 404 page

## 🔄 State Management

### Auth Slice
- `isAuthenticated`: Boolean
- `user`: User object with id, email, name

### Applications Slice
- `applications`: Array of application objects
- `filters`: Search term, status, sort options

### Theme Slice
- `darkMode`: Boolean

## 📱 Responsive Breakpoints

The app is fully responsive with Tailwind CSS breakpoints:
- **Mobile**: Default styles
- **Tablet**: `md:` (768px and up)
- **Desktop**: `lg:` (1024px and up)

## 🌙 Dark Mode

Dark mode is implemented using Tailwind CSS's dark mode class strategy:
- Toggle saves preference to localStorage
- Applied to entire app via `dark:` classes
- All components support dark theme

## 📦 Dependencies

### Core
- react@^18.2.0
- react-dom@^18.2.0
- react-router-dom@^6.16.0

### State Management
- @reduxjs/toolkit@^1.9.7
- react-redux@^8.1.3

### UI & Styling
- tailwindcss@^3.3.5
- recharts@^2.10.3

### Utilities
- clsx@^2.0.0
- date-fns@^2.30.0

## 🚀 Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder. You can preview the production build:

```bash
npm run preview
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📞 Support

If you encounter any issues, please:

1. Check the browser console for errors
2. Verify that localStorage is enabled
3. Clear localStorage and reload if data seems corrupted
4. Check that all dependencies are properly installed

## ✨ Future Enhancements

- Export data as CSV
- Import applications from CSV
- Email reminders for interviews
- Notes/timeline for each application
- Interview notes and questions
- Salary tracking
- Backend API integration
