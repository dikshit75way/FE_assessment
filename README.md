# AppointmentHub - Production-Ready Appointment Scheduling Application

A comprehensive React + TypeScript appointment scheduling system for clinics, salons, and coworking spaces.

## Features Implemented

### Core Features
- **User-Friendly Appointment Booking**: Interactive calendar and time slot selection
- **Calendar View**: Multi-month navigation with available slots
- **Staff & User Profile Management**: Comprehensive profile pages with staff details and ratings
- **Appointment Management**: Book, reschedule, and cancel appointments
- **Dark/Light Theme Support**: Seamless theme switching with persistence
- **Advanced React Patterns**: HOCs, Render Props, Compound Components, and custom hooks

### Security & Authorization
- **JWT Authentication**: Token-based authentication with refresh token flow (mocked on frontend)
- **RBAC (Role-Based Access Control)**: Three roles - admin, staff, client with specific permissions
- **Protected Routes**: Role-based route protection and access control
- **Secure Storage Simulation**: localStorage fallback with IndexedDB simulation

### UI/UX
- **Framer Motion Animations**: Smooth transitions and micro-interactions
- **Skeleton Loaders & Shimmer Effects**: Loading states for better UX
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessible UI**: ARIA labels, semantic HTML, and focus management

### Tech Stack
- React 18 + TypeScript
- Redux Toolkit + RTK Query
- React Router DOM (v6+)
- Framer Motion for animations
- React Hook Form for form management
- TailwindCSS v4 with design tokens
- Comprehensive custom hooks and patterns

## Project Structure

\`\`\`
src/
├── components/          # Reusable React components
│   ├── common/         # Shared components (LoadingSpinner, Notification, etc.)
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components (Sidebar, Header, MainLayout)
│   ├── calendar/       # Calendar components
│   ├── booking/        # Booking-related components
│   ├── appointments/   # Appointment management components
│   ├── dashboard/      # Dashboard components
│   ├── profile/        # Profile components
│   └── patterns/       # Pattern examples
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── hocs/               # Higher-Order Components
├── patterns/           # React patterns (RenderProps, CompoundComponents)
├── store/              # Redux slices and store configuration
├── contexts/           # React contexts (ThemeContext)
├── routes/             # Routing configuration
├── types/              # TypeScript types and interfaces
├── utils/              # Utility functions (validators, formatters)
└── index.css         # Global styles and design tokens
\`\`\`

## Custom Hooks

- **useAuth**: Authentication state and login/logout logic
- **useCalendar**: Calendar date management
- **useProfile**: User profile operations
- **useAppointments**: Appointment management
- **useRBAC**: Role-based access control
- **useOfflineStorage**: Local storage management
- **useAsync**: Generic async operation handler
- **useDebounce**: Value debouncing
- **usePrevious**: Track previous value
- **useLocalStorage**: Local storage with sync
- **useFormState**: Form state management

## Advanced React Patterns

1. **Custom Hooks**: Reusable stateful logic
2. **HOCs (Higher-Order Components)**: withAuthGuard, withRoleProtection, withErrorBoundary
3. **Render Props**: AuthConsumer pattern for auth logic sharing
4. **Compound Components**: Tabs pattern with context
5. **Error Boundaries**: Error handling with fallback UI
6. **State Lifting**: Shared state management between components

## Design System

### Color Palette
- **Primary**: Deep Medical Blue (#3b82f6)
- **Accent**: Teal Green (#10b981)
- **Neutrals**: White, grays, and dark variants
- **States**: Success, error, warning, info

### Typography
- **Headings**: Semi-bold to bold weights
- **Body**: Regular weight, optimized line-height (1.4-1.6)
- **Monospace**: For code snippets

### Spacing & Layout
- TailwindCSS spacing scale (4px base unit)
- Flexbox-first layout approach
- Mobile-first responsive design

## Mock Data & APIs

All backend operations are mocked on the frontend using:
- Mock data generators
- Simulated API delays
- localStorage for persistence
- Redux store for state management

## Authentication Flow

1. User logs in with demo credentials
2. Mock JWT tokens are generated (stored in Redux and localStorage)
3. Refresh token flow simulated for token rotation
4. Protected routes validate user tokens and roles
5. Session persists across page refreshes

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Login with demo credentials:
   - Admin: Use email with "admin" prefix (admin@example.com)
   - Staff: Use email with "staff" prefix (staff@example.com)
   - Client: Use regular email or "client" prefix
4. Password: Any value (mocked validation)

## Key Implementation Details

- **Code Splitting**: Lazy-loaded route components with Suspense
- **Performance**: Memoized selectors, optimized re-renders
- **Type Safety**: Strict TypeScript with no-any enforcement
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Error Handling**: Comprehensive error boundaries and validation

