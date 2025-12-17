# Decokartz 2025 - Ecommerce Platform

A modern ecommerce platform built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- 🔐 **Authentication**: User registration, login, and protected routes
- 🛍️ **Shopping Cart**: Add, update, remove items with real-time cart count
- 💳 **Payment Processing**: Multiple payment methods (Card, UPI, COD)
- 📦 **Order Management**: Order tracking and status updates
- 👨‍💼 **Admin Dashboard**: Product and order management
- 📱 **Responsive Design**: Mobile-first responsive design
- 🎨 **Modern UI**: Built with shadcn/ui components

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **State Management**: React Query, Context API
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   └── ...
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx     # Authentication hook
│   ├── useCart.tsx     # Cart management hook
│   └── ...
├── lib/                # Utility libraries
│   ├── supabase.ts     # Supabase client
│   └── utils.ts        # Utility functions
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   ├── Login.tsx       # Authentication page
│   ├── Cart.tsx        # Shopping cart
│   ├── Payment.tsx     # Checkout page
│   ├── Admin.tsx       # Admin dashboard
│   └── ...
└── App.tsx             # Main app component
```

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd Decokartz2025/Decokartz
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Update the `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `supabase-schema.sql` to create all tables and policies

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Database Schema

### Tables

- **profiles**: User profile information
- **products**: Product catalog
- **categories**: Product categories
- **cart_items**: Shopping cart items
- **orders**: Customer orders
- **order_items**: Individual order line items

### Key Features

- **Row Level Security (RLS)**: Secure data access policies
- **Real-time subscriptions**: Live updates for cart and orders
- **User authentication**: Email/password with Supabase Auth
- **File storage**: Product images (can be extended)

## Available Pages

- `/` - Home page with product categories
- `/login` - User authentication
- `/cart` - Shopping cart management
- `/payment` - Checkout and payment processing
- `/admin` - Admin dashboard (product/order management)
- `/order-confirmation` - Order success page
- Category pages: `/decor`, `/furniture`, `/lighting`, etc.

## Admin Features

- Product management (CRUD operations)
- Order status updates
- Sales analytics dashboard
- Inventory management

## Payment Methods

- Credit/Debit Cards
- UPI payments
- Cash on Delivery (COD)

## Security Features

- JWT-based authentication
- Row-level security policies
- Input validation with Zod
- CSRF protection
- Secure API endpoints

## Development

### Adding New Products

Products can be added through the admin dashboard or directly in the database:

```sql
INSERT INTO products (name, description, price, category, image_url, stock)
VALUES ('Product Name', 'Description', 999.00, 'category', 'image_url', 10);
```

### Customizing Categories

Update categories in the database and add corresponding routes in `App.tsx`.

### Environment Variables

Required environment variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel/Netlify

1. Connect your repository
2. Set environment variables
3. Deploy with build command: `npm run build`
4. Set publish directory: `dist`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please create an issue in the repository.