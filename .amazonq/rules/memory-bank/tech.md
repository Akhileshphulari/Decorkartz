# Technology Stack & Development Setup

## Programming Languages & Versions

### Primary Languages
- **TypeScript 5.8.3**: Main development language with strict type checking
- **JavaScript (ES2022)**: For configuration files and legacy compatibility
- **SQL**: Database schema and queries for Supabase PostgreSQL
- **CSS**: Styling with Tailwind CSS utility classes

### Runtime Environment
- **Node.js**: Latest LTS version (18.x or higher)
- **Bun**: Alternative runtime with lockfile (`bun.lockb`)

## Frontend Technology Stack

### Core Framework
- **React 18.3.1**: Component-based UI library with concurrent features
- **Vite 5.4.21**: Fast build tool and development server
- **React Router DOM 6.30.1**: Client-side routing and navigation

### UI & Styling
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **shadcn/ui**: Modern component library built on Radix UI
- **Radix UI Primitives**: Accessible, unstyled UI components
- **Tailwind Animate**: CSS animations and transitions
- **Lucide React 0.462.0**: Icon library

### State Management
- **React Query (TanStack) 5.83.0**: Server state management and caching
- **React Context API**: Global client state management
- **React Hook Form 7.61.1**: Form state and validation
- **Zod 3.25.76**: Schema validation and type inference

### Backend & Database
- **Supabase 2.80.0**: Backend-as-a-Service platform
  - PostgreSQL database with real-time subscriptions
  - Authentication and user management
  - Row Level Security (RLS) policies
  - File storage capabilities

## Development Tools & Configuration

### Build System
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

### Code Quality Tools
- **ESLint 9.32.0**: Code linting and style enforcement
- **TypeScript ESLint 8.38.0**: TypeScript-specific linting rules
- **Prettier**: Code formatting (via ESLint integration)

### Development Dependencies
```json
{
  "@vitejs/plugin-react-swc": "^3.11.0",
  "@types/node": "^22.16.5",
  "@types/react": "^18.3.23",
  "@types/react-dom": "^18.3.7",
  "autoprefixer": "^10.4.21",
  "postcss": "^8.5.6",
  "tailwindcss": "^3.4.17"
}
```

## Configuration Files

### TypeScript Configuration
- **tsconfig.json**: Base TypeScript configuration
- **tsconfig.app.json**: Application-specific settings
- **tsconfig.node.json**: Node.js environment settings

### Build Configuration
- **vite.config.ts**: Vite build and development server settings
- **postcss.config.js**: PostCSS plugins for Tailwind CSS
- **tailwind.config.ts**: Tailwind CSS customization
- **components.json**: shadcn/ui component configuration

### Linting Configuration
- **eslint.config.js**: ESLint rules and parser settings

## Environment Setup

### Required Environment Variables
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Development Commands

#### Initial Setup
```bash
# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

#### Build Commands
```bash
# Development build
npm run build:dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Database Setup Commands
```bash
# Connect to Supabase project
supabase init
supabase link --project-ref your-project-ref

# Apply database migrations
supabase db push

# Generate TypeScript types
supabase gen types typescript --local > src/types/database.types.ts
```

## Key Dependencies & Their Purposes

### UI Component Libraries
- **@radix-ui/react-***: Accessible, unstyled UI primitives
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility
- **tailwind-merge**: Tailwind class merging utility

### Form & Validation
- **@hookform/resolvers**: React Hook Form validation resolvers
- **zod**: Runtime type validation and schema definition

### Data Fetching & State
- **@tanstack/react-query**: Server state management
- **@supabase/supabase-js**: Supabase client library

### Utilities & Helpers
- **date-fns**: Date manipulation and formatting
- **sonner**: Toast notification system
- **cmdk**: Command palette component
- **vaul**: Drawer/modal component

## Development Workflow

### Local Development
1. **Environment Setup**: Configure `.env` with Supabase credentials
2. **Database Setup**: Run SQL migrations in Supabase dashboard
3. **Development Server**: Start with `npm run dev`
4. **Hot Reload**: Automatic browser refresh on file changes

### Code Quality Workflow
1. **Type Checking**: TypeScript compilation
2. **Linting**: ESLint validation
3. **Formatting**: Automatic code formatting
4. **Build Validation**: Production build testing

### Deployment Workflow
1. **Build**: Generate production assets with `npm run build`
2. **Preview**: Test production build locally
3. **Deploy**: Upload `dist/` folder to hosting platform
4. **Environment Variables**: Configure production environment

## Performance Optimizations

### Build Optimizations
- **Code Splitting**: Automatic route-based splitting
- **Tree Shaking**: Dead code elimination
- **Asset Optimization**: Image and CSS optimization
- **Bundle Analysis**: Vite bundle analyzer

### Runtime Optimizations
- **React Query Caching**: Intelligent data caching
- **Component Lazy Loading**: Dynamic imports for routes
- **Image Optimization**: Responsive images and lazy loading
- **CSS Purging**: Unused Tailwind class removal

## Browser Support
- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 90+
- **ES2022 Features**: Native support for modern JavaScript features

This technology stack provides a modern, scalable foundation for the e-commerce platform with excellent developer experience and performance characteristics.    a