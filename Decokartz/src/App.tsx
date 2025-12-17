import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import NewArrivals from "./pages/NewArrivals";
import Decor from "./pages/Decor";
import Kitchen from "./pages/Kitchen";
import Lighting from "./pages/Lighting";
import WallDecor from "./pages/WallDecor";
import Bath from "./pages/Bath";
import Furniture from "./pages/Furniture";

import Admin from "./pages/Admin";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import OrderConfirmation from "./pages/OrderConfirmation";
import Search from "./pages/Search";
import Wishlist from "./pages/Wishlist";
import ProductDetail from "./pages/ProductDetail";
import ResetPassword from "./pages/ResetPassword";
import Users from "./pages/Users";
import Account from "./pages/Account";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/new-arrivals" element={<NewArrivals />} />
              <Route path="/decor" element={<Decor />} />
              <Route path="/kitchen" element={<Kitchen />} />
              <Route path="/lighting" element={<Lighting />} />
              <Route path="/wall-decor" element={<WallDecor />} />
              <Route path="/bath" element={<Bath />} />
              <Route path="/furniture" element={<Furniture />} />

              <Route path="/admin" element={<Admin />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/search" element={<Search />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/users" element={<Users />} />
              <Route path="/account" element={<Account />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;