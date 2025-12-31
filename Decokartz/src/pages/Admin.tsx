import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Package, Users, ShoppingCart, UserCog } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminAnalytics from "@/components/AdminAnalytics";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  stock: number;
  created_at: string;
}

interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: string;
  created_at: string;
  user_email: string;
  payment_method?: string;
  shipping_address?: string;
}

interface User {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string;
}

const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    todayRevenue: 0,
    weekRevenue: 0,
    monthRevenue: 0,
    lowStock: 0,
    pendingOrders: 0,
    completedOrders: 0
  });
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: 0,
    category: "",
    image_url: "",
    stock: 0
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchProducts();
    fetchOrders();
    fetchUsers();
  }, [user, navigate]);

  useEffect(() => {
    calculateStats();
  }, [orders, products]);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      toast({ title: "Error", description: "Failed to fetch products", variant: "destructive" });
    } else {
      setProducts(data || []);
    }
  };

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        profiles(email)
      `)
      .order('created_at', { ascending: false });
    
    if (error) {
      toast({ title: "Error", description: "Failed to fetch orders", variant: "destructive" });
    } else {
      setOrders(data?.map(order => ({
        ...order,
        user_email: order.profiles?.email || 'Unknown'
      })) || []);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data: { users: authUsers }, error } = await supabase.auth.admin.listUsers();
      if (!error && authUsers) {
        setUsers(authUsers as User[]);
      }
    } catch (error) {
      // Admin API not available, skip
    }
  };

  const calculateStats = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);
    const todayRevenue = orders.filter(o => new Date(o.created_at) >= today).reduce((sum, o) => sum + o.total_amount, 0);
    const weekRevenue = orders.filter(o => new Date(o.created_at) >= weekAgo).reduce((sum, o) => sum + o.total_amount, 0);
    const monthRevenue = orders.filter(o => new Date(o.created_at) >= monthAgo).reduce((sum, o) => sum + o.total_amount, 0);
    const lowStock = products.filter(p => p.stock < 10).length;
    const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
    const completedOrders = orders.filter(o => o.status === 'delivered' || o.status === 'completed').length;

    setStats({ totalRevenue, todayRevenue, weekRevenue, monthRevenue, lowStock, pendingOrders, completedOrders });
  };

  const handleAddProduct = async () => {
    const { error } = await supabase
      .from('products')
      .insert([newProduct]);

    if (error) {
      toast({ title: "Error", description: "Failed to add product", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Product added successfully" });
      setIsAddingProduct(false);
      setNewProduct({ name: "", description: "", price: 0, category: "", image_url: "", stock: 0 });
      fetchProducts();
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;

    const { error } = await supabase
      .from('products')
      .update(editingProduct)
      .eq('id', editingProduct.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update product", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Product updated successfully" });
      setEditingProduct(null);
      fetchProducts();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete product", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Product deleted successfully" });
      fetchProducts();
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (error) {
      toast({ title: "Error", description: "Failed to update order status", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Order status updated" });
      fetchOrders();
    }
  };

  return (
    <div className="container mx-auto p-6 min-h-screen bg-neutral-50">
      
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-light tracking-wider text-neutral-800">Admin Dashboard</h1>
          <div className="w-20 h-0.5 bg-neutral-800 mt-2"></div>
        </div>
        <Button onClick={() => navigate("/users")} variant="outline">
          <UserCog className="w-4 h-4 mr-2" />
          View All Users
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-neutral-200 hover:shadow-md transition-all duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-light tracking-wide text-neutral-600">Total Revenue</CardTitle>
            <ShoppingCart className="h-5 w-5 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-light text-neutral-900">₹{stats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-neutral-500 mt-1">All time earnings</p>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 hover:shadow-md transition-all duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-light tracking-wide text-neutral-600">Month Revenue</CardTitle>
            <ShoppingCart className="h-5 w-5 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-light text-neutral-900">₹{stats.monthRevenue.toLocaleString()}</div>
            <p className="text-xs text-neutral-500 mt-1">Last 30 days</p>
          </CardContent>
        </Card>
        
        <Card className="border-neutral-200 hover:shadow-md transition-all duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-light tracking-wide text-neutral-600">Total Orders</CardTitle>
            <Package className="h-5 w-5 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-light text-neutral-900">{orders.length}</div>
            <p className="text-xs text-neutral-500 mt-1">
              {stats.pendingOrders} pending • {stats.completedOrders} completed
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-neutral-200 hover:shadow-md transition-all duration-300 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-light tracking-wide text-neutral-600">Total Users</CardTitle>
            <Users className="h-5 w-5 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-light text-neutral-900">{users.length}</div>
            <p className="text-xs text-neutral-500 mt-1">Registered customers</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">₹{stats.todayRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">{products.length}</div>
            <p className="text-xs text-red-600 mt-1">{stats.lowStock} low stock items</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Week Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">₹{stats.weekRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-4">
        <TabsList className="bg-white border border-neutral-200">
          <TabsTrigger value="analytics" className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white font-light">Analytics</TabsTrigger>
          <TabsTrigger value="products" className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white font-light">Products ({products.length})</TabsTrigger>
          <TabsTrigger value="orders" className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white font-light">Orders ({orders.length})</TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white font-light">Users ({users.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics">
          <AdminAnalytics />
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Products</h2>
            <Dialog open={isAddingProduct} onOpenChange={setIsAddingProduct}>
              <DialogTrigger asChild>
                <Button><Plus className="w-4 h-4 mr-2" />Add Product</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="decor">Decor</SelectItem>
                        <SelectItem value="furniture">Furniture</SelectItem>
                        <SelectItem value="lighting">Lighting</SelectItem>
                        <SelectItem value="kitchen">Kitchen</SelectItem>
                        <SelectItem value="bath">Bath</SelectItem>
                        <SelectItem value="wall-decor">Wall Decor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="image_url">Image URL</Label>
                    <Input
                      id="image_url"
                      value={newProduct.image_url}
                      onChange={(e) => setNewProduct({...newProduct, image_url: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                    />
                  </div>
                  <Button onClick={handleAddProduct} className="w-full">Add Product</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <img 
                      src={product.image_url || '/placeholder.svg'} 
                      alt={product.name} 
                      className="w-16 h-16 object-cover rounded border"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{product.category}</Badge>
                  </TableCell>
                  <TableCell className="font-bold text-green-600">₹{product.price.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={product.stock < 10 ? 'destructive' : 'default'}>
                      {product.stock}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingProduct(product)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Orders Management</h2>
            <div className="flex gap-2">
              <Badge variant="outline">{stats.pendingOrders} Pending</Badge>
              <Badge variant="default">{stats.completedOrders} Completed</Badge>
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer Email</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Update Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{order.id.slice(0, 8)}...</code>
                  </TableCell>
                  <TableCell className="font-medium">{order.user_email}</TableCell>
                  <TableCell className="font-bold text-green-600">₹{order.total_amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={order.status === 'delivered' || order.status === 'completed' ? 'default' : order.status === 'cancelled' ? 'destructive' : 'secondary'}>
                      {order.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {new Date(order.created_at).toLocaleDateString('en-IN', { 
                      day: '2-digit', 
                      month: 'short', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.status}
                      onValueChange={(value) => updateOrderStatus(order.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">User Management</h2>
            <Button onClick={() => navigate("/users")} variant="outline">
              View Detailed Users
            </Button>
          </div>
          {users.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No users found or admin access required
              </CardContent>
            </Card>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Registered Date</TableHead>
                  <TableHead>Last Sign In</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.slice(0, 10).map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.email}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">{user.id.substring(0, 8)}...</code>
                    </TableCell>
                    <TableCell className="text-sm">
                      {new Date(user.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </TableCell>
                    <TableCell className="text-sm">
                      {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Never'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          {users.length > 10 && (
            <p className="text-sm text-muted-foreground text-center">
              Showing 10 of {users.length} users. <Button variant="link" onClick={() => navigate("/users")}>View all</Button>
            </p>
          )}
        </TabsContent>
      </Tabs>

      {editingProduct && (
        <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Product</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Name</Label>
                <Input
                  id="edit-name"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-price">Price</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="edit-stock">Stock</Label>
                <Input
                  id="edit-stock"
                  type="number"
                  value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({...editingProduct, stock: Number(e.target.value)})}
                />
              </div>
              <Button onClick={handleUpdateProduct} className="w-full">Update Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Admin;