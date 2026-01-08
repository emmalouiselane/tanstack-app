# Spark Lane - Personal Productivity App

A modern React application for personal productivity with TanStack Router, TypeScript, Vite, and Google OAuth authentication.

## Features

- ⚡️ Vite for fast development and building
- ⚛️ React 18 with TypeScript
- 🛣️ TanStack Router for type-safe routing
- 🔐 Google OAuth authentication
- 🌸 DaisyUI for modern UI components
- 🎨 Tailwind CSS v4 for styling
- 🔥 Hot Module Replacement (HMR)
- 📦 Optimized production builds

## App Features

### 🏠 Landing Page
- Modern gradient design with green and pink theme
- Technology stack showcase
- Call-to-action for user registration
- Personalized welcome for authenticated users

### 🔐 Authentication
- Google OAuth integration
- Secure token management
- Persistent user sessions
- Automatic redirects based on auth status

### 📊 Planned Features
- **Budget Tracking**: Monitor expenses and manage budgets
- **To-Do/Habit Tracker**: Track daily tasks and build habits
- **75 Soft Challenge**: Follow the 75-day productivity program

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up Google OAuth:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Select "Web application"
   - Add authorized JavaScript origins: `http://localhost:5174`
   - Copy Client ID and Client Secret

3. Create environment variables:
   ```bash
   # Create .env file in root directory
   VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
   VITE_GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5174`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run gen-routes` - Generate TanStack Router route tree

## Project Structure

```
src/
├── main.tsx          # App entry point with AuthProvider
├── routeTree.gen.ts  # Auto-generated route tree
├── contexts/         # React contexts
│   └── AuthContext.tsx
├── config/           # Configuration files
│   └── googleOAuth.ts
├── routes/           # Route components
│   ├── __root.tsx    # Root layout
│   ├── index.tsx     # Home page
│   └── login.tsx     # Login page
└── vite-env.d.ts    # Vite environment types
```

## Authentication Flow

1. **Login**: Navigate to `/login` and click "Sign in with Google"
2. **OAuth**: Google handles authentication and returns user data
3. **Storage**: User info is stored in localStorage and context
4. **Navigation**: User is redirected to home page with profile displayed
5. **Logout**: Clear user data and return to logged-out state

## Adding New Routes

Create a new file in the `src/routes/` directory. TanStack Router will automatically detect and include it in the route tree.

Example: `src/routes/about.tsx`
```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return <div>About Page</div>
}
```

## Learn More

- [TanStack Router Documentation](https://tanstack.com/router/latest)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Google OAuth Documentation](https://developers.google.com/identity/gsi/web)