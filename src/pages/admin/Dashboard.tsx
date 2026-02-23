import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatsCard from "@/components/admin/StatsCard";
import { ShoppingCart, DollarSign, Package, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split("T")[0];

      const [ordersToday, weeklyOrders, products, lowStock] = await Promise.all([
        supabase.from("orders").select("id, total_amount").gte("created_at", today),
        supabase.from("orders").select("total_amount").gte("created_at", weekAgo),
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("products").select("id", { count: "exact", head: true }).lt("stock_quantity", 5),
      ]);

      const weeklyTotal = (weeklyOrders.data || []).reduce((s, o) => s + Number(o.total_amount), 0);

      return {
        todayOrders: ordersToday.data?.length || 0,
        weeklySales: weeklyTotal,
        totalProducts: products.count || 0,
        lowStockCount: lowStock.count || 0,
      };
    },
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["admin-recent-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);
      return data || [];
    },
  });

  const { data: lowStockProducts } = useQuery({
    queryKey: ["admin-low-stock"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, name, sku, stock_quantity, low_stock_alert")
        .lt("stock_quantity", 5)
        .order("stock_quantity", { ascending: true })
        .limit(10);
      return data || [];
    },
  });

  // Mock chart data (will be real when orders exist)
  const chartData = Array.from({ length: 30 }, (_, i) => ({
    day: `${30 - i}`,
    sales: Math.floor(Math.random() * 50000) + 5000,
  })).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">ড্যাশবোর্ড</h1>
        <p className="text-muted-foreground">স্বাগতম! আপনার স্টোরের ওভারভিউ</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="আজকের অর্ডার" value={stats?.todayOrders ?? 0} icon={ShoppingCart} />
        <StatsCard
          title="সাপ্তাহিক সেলস"
          value={`৳${(stats?.weeklySales ?? 0).toLocaleString()}`}
          icon={DollarSign}
        />
        <StatsCard title="মোট প্রোডাক্ট" value={stats?.totalProducts ?? 0} icon={Package} />
        <StatsCard
          title="লো স্টক আইটেম"
          value={stats?.lowStockCount ?? 0}
          icon={AlertTriangle}
          subtitle="স্টক ৫ এর নিচে"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>সেলস গ্রাফ (গত ৩০ দিন)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>সাম্প্রতিক অর্ডার</CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders && recentOrders.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>অর্ডার</TableHead>
                    <TableHead>কাস্টমার</TableHead>
                    <TableHead>টোটাল</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order: any) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-xs">{order.order_number}</TableCell>
                      <TableCell>{order.customer_name}</TableCell>
                      <TableCell>৳{Number(order.total_amount).toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[order.order_status] || ""} variant="outline">
                          {order.order_status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-muted-foreground text-sm py-8 text-center">কোনো অর্ডার নেই</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>লো স্টক অ্যালার্ট</CardTitle>
          </CardHeader>
          <CardContent>
            {lowStockProducts && lowStockProducts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>প্রোডাক্ট</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>স্টক</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockProducts.map((p: any) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.name}</TableCell>
                      <TableCell className="font-mono text-xs">{p.sku}</TableCell>
                      <TableCell>
                        <Badge variant="destructive">{p.stock_quantity}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-muted-foreground text-sm py-8 text-center">সব প্রোডাক্ট পর্যাপ্ত স্টকে আছে</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
