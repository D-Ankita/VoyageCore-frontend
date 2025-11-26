# VoyageCore Frontend

A production-quality Next.js frontend for the VoyageCore AI Trip Planner, built with TypeScript, Tailwind CSS, and React Query.

## Features

- 🔐 **Authentication**: Register and login with JWT token management
- 📊 **Dashboard**: Overview of trips with statistics
- ✈️ **Trip Management**: Create, view, list, and delete trips
- 📅 **Trip Details**: Detailed view with itinerary, charts, and real-time status polling
- ⚙️ **Preferences**: Manage travel preferences and budget
- 📈 **Metrics**: System metrics dashboard with visualizations
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **React Query** (TanStack Query) for server state management
- **Tailwind CSS** for styling
- **Zod** for form validation
- **React Hook Form** for form handling
- **Recharts** for data visualization
- **Axios** for API calls

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard page
│   ├── trips/             # Trip management pages
│   ├── preferences/        # Preferences page
│   ├── metrics/           # Metrics page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── providers.tsx      # React Query provider
├── components/            # React components
│   └── layout/            # Layout components
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts         # Authentication hook
│   ├── useTrips.ts        # Trip management hooks
│   ├── usePreferences.ts # Preferences hooks
│   └── useMetrics.ts      # Metrics hook
├── lib/                   # Utilities
│   ├── apiClient.ts       # API client with auth
│   └── utils.ts           # Helper functions
├── types/                 # TypeScript types
└── middleware.ts          # Next.js middleware for auth
```

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3001](http://localhost:3001)

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: `http://localhost:3000`)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Authentication
- User registration and login
- JWT token stored in cookies
- Protected routes with middleware
- Auto-redirect based on auth status

### Trip Management
- Create new trips with preferences
- View all trips with pagination
- Filter and sort trips
- View detailed trip information
- Real-time status polling for pending trips
- Delete trips

### Trip Details
- Full itinerary display
- Day-by-day activity breakdown
- Budget visualization
- Cost charts (daily costs, activity types)
- Agent pipeline status indicator
- Re-optimize functionality

### Preferences
- Set travel preferences (nature, culture, nightlife, etc.)
- Budget configuration
- Cuisine preferences

### Metrics Dashboard
- System metrics visualization
- Cache performance
- Job processing stats
- Request metrics
- Agent execution stats

## API Integration

The frontend communicates with the VoyageCore backend API. Make sure the backend is running on the configured port (default: 3000).

### API Endpoints Used

- `POST /user/register` - User registration
- `POST /user/login` - User login
- `GET /user/:id/preferences` - Get preferences
- `PUT /user/:id/preferences` - Update preferences
- `GET /trip` - List trips (with pagination/filtering)
- `GET /trip/:id` - Get trip details
- `POST /trip/create` - Create trip
- `POST /trip/:id/optimize` - Re-optimize trip
- `DELETE /trip/:id` - Delete trip
- `GET /metrics/summary` - Get metrics

## Development

### Code Style

- TypeScript strict mode (no `any`)
- Functional components with hooks
- Consistent naming conventions
- Modular component structure

### State Management

- **React Query** for server state (API data)
- **React Hook Form** for form state
- **Local state** for UI-only state

### Styling

- Tailwind CSS utility classes
- Consistent color scheme (primary colors)
- Responsive design (mobile-first)
- Reusable component patterns

## Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## Notes

- The frontend runs on port 3001 by default (backend on 3000)
- Authentication tokens are stored in HTTP-only cookies (via js-cookie)
- Real-time updates use React Query's polling feature
- All API calls go through the centralized `apiClient`

## Troubleshooting

**CORS Issues**: Make sure the backend has CORS enabled for the frontend origin.

**Authentication Issues**: Check that the JWT token is being stored correctly in cookies.

**API Connection**: Verify `NEXT_PUBLIC_API_URL` matches your backend URL.

---

**Built with ❤️ for VoyageCore**

