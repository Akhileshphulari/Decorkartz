# Project Structure & Architecture

## Directory Organization

### Root Structure
```
Decokartz2025/
├── .amazonq/rules/memory-bank/    # AI assistant memory bank
├── Decokartz/                     # Main application directory
├── Decokartz2025/                 # Duplicate/backup directory
└── package.json                   # Root package configuration
```

### Main Application Structure (`Decokartz/`)
```
Decokartz/
├── public/                        # Static assets
│   ├── placeholder.svg           # Default product images
│   └── robots.txt               # SEO configuration
├── src/                          # Source code
│   ├── components/              # Reusable UI components
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility libraries
│   ├── pages/                   # Page components
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css               # Global styles
├── .env                         # Environment variables
├── package.json                 # Dependencies and scripts
├── tailwind.config.ts          # Tailwind CSS configuration
├── vite.config.ts              # Vite build configuration
└── *.sql                       # Database schema files
```

## Core Components Architecture

### UI Components (`src/components/`)
```
components/
├── ui/                          # shadcn/ui component library
│   ├── button.tsx              # Button variants and styles
│   ├── card.tsx                # Card layouts
│   ├── dialog.tsx              # Modal dialogs
│   ├── form.tsx                # Form components
│   ├── input.tsx               # Input fields
│   ├── table.tsx               # Data tables
│   └── ...                     # Other UI primitives
├── ErrorBoundary.tsx           # Error handling wrapper
├── Header.tsx                  # Navigation header
├── ProtectedRoute.tsx          # Authentication guard
└── Receipt.tsx                 # Order receipt component
```

### Custom Hooks (`src/hooks/`)
```
hooks/
├── useAuth.tsx                 # Authentication state management
├── useCart.tsx                 # Shopping cart operations
└── use-toast.ts               # Toast notification system
```

### Utility Libraries (`src/lib/`)
```
lib/
├── supabase.ts                 # Supabase client configuration
└── utils.ts                   # Utility functions and helpers
```

### Page Components (`src/pages/`)
```
pages/
├── Index.tsx                   # Home page with categories
├── Login.tsx                   # Authentication page
├── Cart.tsx                    # Shopping cart management
├── Payment.tsx                 # Checkout and payment
├── Admin.tsx                   # Administrative dashboard
├── ProductDetail.tsx           # Individual product view
├── Search.tsx                  # Product search results
├── OrderConfirmation.tsx       # Order success page
├── Wishlist.tsx               # Saved items
├── NotFound.tsx               # 404 error page
└── Category Pages/             # Product category pages
    ├── Furniture.tsx
    ├── Lighting.tsx
    ├── Decor.tsx
    ├── Kitchen.tsx
    ├── Bath.tsx
    └── WallDecor.tsx
```

## Architectural Patterns

### Component Architecture
- **Atomic Design**: UI components built from small, reusable primitives
- **Container/Presentational**: Pages handle logic, components handle presentation
- **Compound Components**: Complex UI elements composed of smaller parts
- **Higher-Order Components**: ProtectedRoute wraps authenticated pages

### State Management
- **Context API**: Global authentication and cart state
- **React Query**: Server state management and caching
- **Local State**: Component-specific state with useState/useReducer
- **Form State**: React Hook Form for complex form management

### Data Flow
```
User Interaction → Page Component → Custom Hook → Supabase Client → Database
                                 ↓
                              UI Update ← React Query Cache ← API Response
```

### Routing Architecture
- **React Router DOM**: Client-side routing
- **Protected Routes**: Authentication-gated pages
- **Dynamic Routes**: Product detail pages with parameters
- **Nested Routes**: Category-based navigation structure

## Database Architecture

### Supabase Integration
- **PostgreSQL Database**: Relational data storage
- **Row Level Security**: User-based data access policies
- **Real-time Subscriptions**: Live updates for cart and orders
- **Authentication**: Built-in user management system

### Key Tables
```
profiles          # User profile information
products          # Product catalog
categories        # Product categorization
cart_items        # Shopping cart contents
orders            # Customer orders
order_items       # Order line items
```

### Security Model
- **JWT Authentication**: Secure user sessions
- **RLS Policies**: Database-level access control
- **API Security**: Protected endpoints with user validation
- **Input Validation**: Zod schemas for data integrity

## Build & Development Architecture

### Build System
- **Vite**: Fast development server and build tool
- **TypeScript**: Type-safe development
- **ESLint**: Code quality and consistency
- **Tailwind CSS**: Utility-first styling

### Development Workflow
```
Development → Type Checking → Linting → Build → Preview → Deploy
```

### Environment Configuration
- **Development**: Local Vite server with hot reload
- **Production**: Optimized build with code splitting
- **Environment Variables**: Supabase configuration management

## Component Relationships

### Authentication Flow
```
App.tsx → ProtectedRoute → useAuth Hook → Supabase Auth → User Context
```

### Shopping Cart Flow
```
Product Pages → useCart Hook → Cart Context → Supabase Database → Real-time Updates
```

### Admin Dashboard Flow
```
Admin.tsx → Product Management → Supabase Client → Database Operations → UI Updates
```

This architecture provides a scalable, maintainable foundation for the e-commerce platform with clear separation of concerns and modern React patterns.