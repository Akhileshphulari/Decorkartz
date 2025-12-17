# Development Guidelines & Standards

## Code Quality Standards

### File Structure & Naming Conventions
- **File Extensions**: Use `.tsx` for React components, `.ts` for utilities and hooks
- **Component Names**: PascalCase for components (e.g., `Payment.tsx`, `ErrorBoundary.tsx`)
- **Hook Names**: camelCase starting with "use" (e.g., `useAuth.tsx`, `useCart.tsx`)
- **Utility Files**: kebab-case for multi-word utilities (e.g., `use-toast.ts`)
- **Import Paths**: Use absolute imports with `@/` prefix for src directory

### Code Formatting Patterns
- **Indentation**: 2 spaces consistently throughout codebase
- **Semicolons**: Always use semicolons at statement ends
- **Quotes**: Double quotes for strings, JSX attributes
- **Trailing Commas**: Used in objects, arrays, and function parameters
- **Line Length**: Reasonable line breaks for readability

### TypeScript Standards
- **Interface Definitions**: Clear, descriptive interfaces for all data structures
- **Type Safety**: Strict typing with proper null checks and error handling
- **Generic Types**: Used appropriately for reusable components and hooks
- **Type Imports**: Use `import type` for type-only imports when applicable

## Structural Conventions

### Component Architecture
- **Functional Components**: All components use React functional components with hooks
- **Component Structure**: Standard order: imports, interfaces, component definition, export
- **Props Interfaces**: Define interfaces above component definitions
- **Default Exports**: Use default exports for page components and main components

### State Management Patterns
- **Local State**: `useState` for component-specific state
- **Context Pattern**: Custom context providers with hooks (e.g., `AuthProvider` + `useAuth`)
- **Form State**: React Hook Form for complex forms with validation
- **Server State**: React Query for API data fetching and caching
- **State Updates**: Functional updates with proper immutability

### Error Handling Standards
- **Try-Catch Blocks**: Comprehensive error handling in async operations
- **Toast Notifications**: Consistent user feedback using toast system
- **Error Boundaries**: React Error Boundaries for component-level error catching
- **Graceful Degradation**: Fallback UI states for loading and error conditions

## API Integration Patterns

### Supabase Integration
- **Client Import**: Consistent import pattern: `import { supabase } from "@/lib/supabase"`
- **Query Building**: Fluent API pattern with method chaining
- **Error Handling**: Proper error checking with `if (error) throw error` pattern
- **Type Safety**: Use of TypeScript interfaces for database responses

### Data Fetching Conventions
```typescript
// Standard query pattern
const { data, error } = await supabase
  .from('table_name')
  .select('*')
  .eq('field', value);

if (error) throw error;
```

### Authentication Patterns
- **Auth State**: Global authentication state via Context API
- **Protected Routes**: Consistent authentication checks
- **User Feedback**: Toast notifications for auth actions
- **Error Messages**: User-friendly error message handling

## UI Component Standards

### shadcn/ui Integration
- **Component Imports**: Consistent import pattern from `@/components/ui/`
- **Styling**: Tailwind CSS classes for styling
- **Variants**: Use of component variants for different states
- **Composition**: Building complex UI from primitive components

### Form Handling
- **React Hook Form**: Standard form library with Zod validation
- **Controlled Components**: Proper controlled component patterns
- **Validation**: Client-side validation with user feedback
- **Form State**: Proper form state management and submission handling

### Icon Usage
- **Lucide React**: Consistent icon library usage
- **Icon Sizing**: Standard sizing with `h-4 w-4` or `h-5 w-5` classes
- **Icon Placement**: Consistent placement in buttons and UI elements

## Internal API Usage Patterns

### Custom Hooks
```typescript
// Standard hook pattern with proper typing
export const useCustomHook = () => {
  const [state, setState] = useState<Type>(initialValue);
  
  const method = async (param: Type) => {
    try {
      // Implementation
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };
  
  return { state, method };
};
```

### Context Providers
```typescript
// Standard context pattern
const Context = createContext<ContextType | undefined>(undefined);

export const Provider = ({ children }: { children: ReactNode }) => {
  // Implementation
  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useContext = () => {
  const context = useContext(Context);
  if (context === undefined) {
    // Fallback or throw error
  }
  return context;
};
```

### Toast Notifications
```typescript
// Standard toast usage pattern
toast({
  title: "Action Result",
  description: "Descriptive message",
  variant: "default" | "destructive"
});
```

## Frequently Used Code Idioms

### Loading States
```typescript
const [loading, setLoading] = useState(false);

const asyncOperation = async () => {
  setLoading(true);
  try {
    // Operation
  } catch (error) {
    // Error handling
  } finally {
    setLoading(false);
  }
};
```

### Conditional Rendering
```typescript
// Standard conditional rendering patterns
{loading ? <LoadingSpinner /> : <Content />}
{error && <ErrorMessage />}
{items.length === 0 ? <EmptyState /> : <ItemList />}
```

### Event Handlers
```typescript
// Standard event handler patterns
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Handle submission
};

const handleChange = (field: string, value: string) => {
  setState(prev => ({ ...prev, [field]: value }));
};
```

### Navigation Patterns
```typescript
// Standard navigation usage
const navigate = useNavigate();

// Navigation with state
navigate('/path', { state: data });

// Simple navigation
navigate('/path');
```

## Popular Annotations & Comments

### TypeScript Annotations
- **Interface Documentation**: Clear interface definitions with descriptive property names
- **Function Signatures**: Proper parameter and return type annotations
- **Generic Constraints**: Appropriate use of generic type constraints
- **Optional Properties**: Proper use of optional properties with `?` operator

### Code Comments
- **Minimal Comments**: Code is self-documenting with clear naming
- **Complex Logic**: Comments for business logic and complex operations
- **TODO Comments**: Temporary comments for future improvements
- **Error Handling**: Comments explaining error scenarios

## Performance Patterns

### React Optimizations
- **Component Memoization**: Strategic use of React.memo for expensive components
- **Callback Optimization**: useCallback for stable function references
- **Effect Dependencies**: Proper dependency arrays in useEffect
- **State Batching**: Leveraging React's automatic state batching

### Data Fetching Optimization
- **React Query**: Caching and background updates for server state
- **Pagination**: Proper pagination implementation for large datasets
- **Debouncing**: Search input debouncing for API calls
- **Optimistic Updates**: Immediate UI updates with rollback on error

## Security Practices

### Input Validation
- **Zod Schemas**: Runtime validation for all user inputs
- **Sanitization**: Proper data sanitization before database operations
- **Type Checking**: Strict TypeScript checking for type safety
- **Error Boundaries**: Preventing application crashes from invalid data

### Authentication Security
- **JWT Handling**: Secure token management via Supabase
- **Route Protection**: Proper authentication guards for protected routes
- **User Context**: Secure user state management
- **Session Management**: Automatic session handling and cleanup

These guidelines ensure consistent, maintainable, and secure code across the entire Decokartz e-commerce platform.