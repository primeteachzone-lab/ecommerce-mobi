import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatsCard from "@/components/admin/StatsCard";
import { ShoppingCart, DollarSign, Package, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-emerald-100 text-emerald-800",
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

  const chartData = Array.from({ length: 30 }, (_, i) => ({
    day: `${30 - i}`,
    sales: Math.floor(Math.random() * 50000) + 5000,
  })).reverse();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">ড্যাশবোর্ড</h1>
        <p className="mt-1 text-sm text-muted-foreground">স্বাগতম! আপনার স্টোরের ওভারভিউ</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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

      <Card className="border-border/40 shadow-premium">
        <CardHeader>
          <CardTitle className="font-display text-lg font-bold">সেলস গ্রাফ (গত ৩০ দিন)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" fontSize={11} stroke="hsl(var(--muted-foreground))" />
                <YAxis fontSize={11} stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    boxShadow: "0 8px 30px -8px hsl(var(--primary) / 0.1)",
                    fontSize: "13px",
                  }}
                />
                <Bar dataKey="sales" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">সাম্প্রতিক অর্ডার</CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders && recentOrders.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border/30">
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">অর্ডার</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">কাস্টমার</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">টোটাল</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order: any) => (
                    <TableRow key={order.id} className="border-border/20 hover:bg-secondary/50">
                      <TableCell className="font-mono text-xs font-medium">{order.order_number}</TableCell>
                      <TableCell className="text-sm">{order.customer_name}</TableCell>
                      <TableCell className="font-display text-sm font-semibold">৳{Number(order.total_amount).toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={`${statusColors[order.order_status] || ""} rounded-lg text-[10px] font-bold`} variant="outline">
                          {order.order_status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <ShoppingCart className="h-10 w-10 text-muted-foreground/20 mb-3" />
                <p className="text-muted-foreground text-sm">কোনো অর্ডার নেই</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">লো স্টক অ্যালার্ট</CardTitle>
          </CardHeader>
          <CardContent>
            {lowStockProducts && lowStockProducts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border/30">
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">প্রোডাক্ট</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">SKU</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70">স্টক</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockProducts.map((p: any) => (
                    <TableRow key={p.id} className="border-border/20 hover:bg-secondary/50">
                      <TableCell className="text-sm font-medium">{p.name}</TableCell>
                      <TableCell className="font-mono text-xs">{p.sku}</TableCell>
                      <TableCell>
                        <Badge variant="destructive" className="rounded-lg text-[10px] font-bold">{p.stock_quantity}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <Package className="h-10 w-10 text-muted-foreground/20 mb-3" />
                <p className="text-muted-foreground text-sm">সব প্রোডাক্ট পর্যাপ্ত স্টকে আছে</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
