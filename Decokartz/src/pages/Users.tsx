import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Search, Users as UsersIcon, Mail, Calendar, ShoppingCart, Heart, Package, Eye } from "lucide-react";
import Header from "@/components/Header";

interface User {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string;
  email_confirmed_at: string;
}

interface UserDetails {
  user: User;
  orders: any[];
  cartItems: any[];
  wishlistItems: any[];
  totalSpent: number;
}

const Users = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchUsers();
  }, [user]);

  const fetchUsers = async () => {
    try {
      const { data: { users: authUsers }, error } = await supabase.auth.admin.listUsers();
      
      if (error) throw error;
      
      setUsers(authUsers as User[]);
    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: "Failed to fetch users. Admin access required.", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchUserDetails = async (userId: string, userEmail: string) => {
    setLoadingDetails(true);
    try {
      const { data: orders } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      const { data: cartItems } = await supabase
        .from('cart_items')
        .select('*, products(*)')
        .eq('user_id', userId);

      const { data: wishlistItems } = await supabase
        .from('wishlist')
        .select('*, products(*)')
        .eq('user_id', userId);

      const totalSpent = orders?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

      const userObj = users.find(u => u.id === userId);
      if (userObj) {
        setSelectedUser({
          user: userObj,
          orders: orders || [],
          cartItems: cartItems || [],
          wishlistItems: wishlistItems || [],
          totalSpent
        });
      }
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to fetch user details", variant: "destructive" });
    } finally {
      setLoadingDetails(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "Never";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg">Loading users...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate("/admin")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Button>
          <h1 className="text-3xl font-bold">User Management</h1>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <UsersIcon className="w-5 h-5" />
                All Users ({users.length})
              </CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredUsers.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No users found
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Last Sign In</TableHead>
                    <TableHead>User ID</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{u.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={u.email_confirmed_at ? "default" : "secondary"}>
                          {u.email_confirmed_at ? "Verified" : "Unverified"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          {formatDate(u.created_at)}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(u.last_sign_in_at)}
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                          {u.id.substring(0, 8)}...
                        </code>
                      </TableCell>
                      <TableCell>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => fetchUserDetails(u.id, u.email)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{users.length}</div>
                <div className="text-sm text-muted-foreground">Total Users</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {users.filter(u => u.email_confirmed_at).length}
                </div>
                <div className="text-sm text-muted-foreground">Verified Users</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">
                  {users.filter(u => !u.email_confirmed_at).length}
                </div>
                <div className="text-sm text-muted-foreground">Unverified Users</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {selectedUser && (
        <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                {selectedUser.user.email}
              </DialogTitle>
            </DialogHeader>
            
            {loadingDetails ? (
              <div className="py-8 text-center">Loading user details...</div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Package className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold">{selectedUser.orders.length}</div>
                        <div className="text-xs text-muted-foreground">Total Orders</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-green-600" />
                        <div className="text-2xl font-bold">{selectedUser.cartItems.length}</div>
                        <div className="text-xs text-muted-foreground">Cart Items</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Heart className="w-8 h-8 mx-auto mb-2 text-red-600" />
                        <div className="text-2xl font-bold">{selectedUser.wishlistItems.length}</div>
                        <div className="text-xs text-muted-foreground">Wishlist</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">₹{selectedUser.totalSpent.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Total Spent</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Account Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">User ID:</span>
                      <code className="text-xs bg-muted px-2 py-1 rounded">{selectedUser.user.id}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-medium">{selectedUser.user.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={selectedUser.user.email_confirmed_at ? "default" : "secondary"}>
                        {selectedUser.user.email_confirmed_at ? "Verified" : "Unverified"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Registered:</span>
                      <span>{formatDate(selectedUser.user.created_at)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Sign In:</span>
                      <span>{formatDate(selectedUser.user.last_sign_in_at)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Orders ({selectedUser.orders.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedUser.orders.length === 0 ? (
                      <p className="text-center text-muted-foreground py-4">No orders yet</p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selectedUser.orders.map((order) => (
                            <TableRow key={order.id}>
                              <TableCell>
                                <code className="text-xs bg-muted px-2 py-1 rounded">{order.id.slice(0, 8)}...</code>
                              </TableCell>
                              <TableCell className="font-bold text-green-600">₹{order.total_amount.toLocaleString()}</TableCell>
                              <TableCell>
                                <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                                  {order.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-sm">{new Date(order.created_at).toLocaleDateString('en-IN')}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5" />
                      Cart Items ({selectedUser.cartItems.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedUser.cartItems.length === 0 ? (
                      <p className="text-center text-muted-foreground py-4">Cart is empty</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedUser.cartItems.map((item: any) => (
                          <div key={item.id} className="flex items-center gap-4 p-2 border rounded">
                            <img src={item.products?.image_url} alt={item.products?.name} className="w-12 h-12 object-cover rounded" />
                            <div className="flex-1">
                              <div className="font-medium">{item.products?.name}</div>
                              <div className="text-sm text-muted-foreground">Qty: {item.quantity}</div>
                            </div>
                            <div className="font-bold">₹{item.products?.price.toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      Wishlist ({selectedUser.wishlistItems.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedUser.wishlistItems.length === 0 ? (
                      <p className="text-center text-muted-foreground py-4">Wishlist is empty</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedUser.wishlistItems.map((item: any) => (
                          <div key={item.id} className="flex items-center gap-4 p-2 border rounded">
                            <img src={item.products?.image_url} alt={item.products?.name} className="w-12 h-12 object-cover rounded" />
                            <div className="flex-1">
                              <div className="font-medium">{item.products?.name}</div>
                            </div>
                            <div className="font-bold">₹{item.products?.price.toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Users;
