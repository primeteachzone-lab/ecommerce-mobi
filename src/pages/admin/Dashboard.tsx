import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatsCard from "@/components/admin/StatsCard";
import {
  ShoppingCart, DollarSign, Package, AlertTriangle,
  TrendingUp, Users, Clock, CheckCircle, Truck, XCircle, FileSearch
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, LineChart, Line } from "recharts";
import { useNavigate } from "react-router-dom";
import { format, subDays, startOfDay } from "date-fns";

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  in_review: "bg-orange-100 text-orange-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-800",
};

const statusLabels: Record<string, string> = {
  pending: "পেন্ডিং",
  confirmed: "কনফার্মড",
  in_review: "ইন-রিভিউ",
  processing: "প্রসেসিং",
  shipped: "শিপড",
  delivered: "ডেলিভার্ড",
  cancelled: "ক্যান্সেলড",
};

const PIE_COLORS = [
  "hsl(43, 100%, 50%)",   // pending - gold
  "hsl(210, 80%, 55%)",   // confirmed - blue
  "hsl(30, 90%, 55%)",    // in_review - orange
  "hsl(270, 60%, 55%)",   // processing - purple
  "hsl(230, 60%, 55%)",   // shipped - indigo
  "hsl(152, 60%, 42%)",   // delivered - green
  "hsl(0, 84%, 60%)",     // cancelled - red
];

export default function Dashboard() {
  const navigate = useNavigate();

  // Main stats
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split("T")[0];
      const monthAgo = new Date(Date.now() - 30 * 86400000).toISOString().split("T")[0];

      const [ordersToday, weeklyOrders, monthlyOrders, products, lowStock] = await Promise.all([
        supabase.from("orders").select("id, total_amount").gte("created_at", today),
        supabase.from("orders").select("total_amount").gte("created_at", weekAgo),
        supabase.from("orders").select("total_amount").gte("created_at", monthAgo),
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("products").select("id", { count: "exact", head: true }).lt("stock_quantity", 5),
      ]);

      const weeklyTotal = (weeklyOrders.data || []).reduce((s, o) => s + Number(o.total_amount), 0);
      const monthlyTotal = (monthlyOrders.data || []).reduce((s, o) => s + Number(o.total_amount), 0);
      const todayTotal = (ordersToday.data || []).reduce((s, o) => s + Number(o.total_amount), 0);

      return {
        todayOrders: ordersToday.data?.length || 0,
        todaySales: todayTotal,
        weeklySales: weeklyTotal,
        monthlySales: monthlyTotal,
        totalProducts: products.count || 0,
        lowStockCount: lowStock.count || 0,
      };
    },
  });

  // Order status breakdown
  const { data: statusBreakdown } = useQuery({
    queryKey: ["admin-status-breakdown"],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("order_status");
      if (!data) return [];
      const counts: Record<string, number> = {};
      data.forEach((o) => {
        const s = o.order_status || "pending";
        counts[s] = (counts[s] || 0) + 1;
      });
      return Object.entries(counts).map(([name, value]) => ({ name, value, label: statusLabels[name] || name }));
    },
  });

  // Daily sales for last 7 days
  const { data: dailySales } = useQuery({
    queryKey: ["admin-daily-sales-7"],
    queryFn: async () => {
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const d = subDays(new Date(), i);
        const dayStart = startOfDay(d).toISOString();
        const dayEnd = new Date(startOfDay(d).getTime() + 86400000).toISOString();
        days.push({ date: format(d, "dd MMM"), dayStart, dayEnd });
      }

      const results = await Promise.all(
        days.map(async (day) => {
          const { data } = await supabase
            .from("orders")
            .select("total_amount")
            .gte("created_at", day.dayStart)
            .lt("created_at", day.dayEnd)
            .not("order_status", "eq", "cancelled");
          const total = (data || []).reduce((s, o) => s + Number(o.total_amount), 0);
          return { day: day.date, sales: total, orders: data?.length || 0 };
        })
      );
      return results;
    },
  });

  // Recent orders
  const { data: recentOrders } = useQuery({
    queryKey: ["admin-recent-orders"],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(8);
      return data || [];
    },
  });

  // Low stock products
  const { data: lowStockProducts } = useQuery({
    queryKey: ["admin-low-stock"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id, name, sku, stock_quantity, low_stock_alert")
        .lt("stock_quantity", 5)
        .order("stock_quantity", { ascending: true })
        .limit(8);
      return data || [];
    },
  });

  // Top selling products (by order_items)
  const { data: topProducts } = useQuery({
    queryKey: ["admin-top-products"],
    queryFn: async () => {
      const { data } = await supabase
        .from("order_items")
        .select("product_name, quantity, total_price");
      if (!data) return [];
      const map: Record<string, { name: string; qty: number; revenue: number }> = {};
      data.forEach((item) => {
        if (!map[item.product_name]) {
          map[item.product_name] = { name: item.product_name, qty: 0, revenue: 0 };
        }
        map[item.product_name].qty += item.quantity;
        map[item.product_name].revenue += Number(item.total_price);
      });
      return Object.values(map)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);
    },
  });

  const totalOrders = statusBreakdown?.reduce((s, i) => s + i.value, 0) || 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">ড্যাশবোর্ড</h1>
        <p className="mt-1 text-sm text-muted-foreground">স্বাগতম! আপনার স্টোরের সম্পূর্ণ ওভারভিউ</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard title="আজকের অর্ডার" value={stats?.todayOrders ?? 0} icon={ShoppingCart} />
        <StatsCard title="আজকের সেলস" value={`৳${(stats?.todaySales ?? 0).toLocaleString()}`} icon={DollarSign} />
        <StatsCard title="সাপ্তাহিক সেলস" value={`৳${(stats?.weeklySales ?? 0).toLocaleString()}`} icon={TrendingUp} />
        <StatsCard title="মাসিক সেলস" value={`৳${(stats?.monthlySales ?? 0).toLocaleString()}`} icon={DollarSign} />
        <StatsCard title="মোট প্রোডাক্ট" value={stats?.totalProducts ?? 0} icon={Package} />
        <StatsCard title="লো স্টক" value={stats?.lowStockCount ?? 0} icon={AlertTriangle} subtitle="স্টক ৫ এর নিচে" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Sales Area Chart */}
        <Card className="lg:col-span-2 border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">সেলস ট্রেন্ড (গত ৭ দিন)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySales || []}>
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(43, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(43, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" fontSize={11} stroke="hsl(var(--muted-foreground))" />
                  <YAxis fontSize={11} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: "13px",
                    }}
                    formatter={(value: number) => [`৳${value.toLocaleString()}`, "সেলস"]}
                  />
                  <Area type="monotone" dataKey="sales" stroke="hsl(var(--accent))" fill="url(#salesGrad)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Order Status Pie Chart */}
        <Card className="border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">অর্ডার স্ট্যাটাস</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusBreakdown || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="label"
                  >
                    {(statusBreakdown || []).map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 justify-center">
              {(statusBreakdown || []).map((s, i) => (
                <div key={s.name} className="flex items-center gap-1.5 text-[11px]">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <span className="text-muted-foreground">{s.label} ({s.value})</span>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-muted-foreground mt-3">মোট অর্ডার: {totalOrders}</p>
          </CardContent>
        </Card>
      </div>

      {/* Top Products & Quick Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <Card className="border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">টপ সেলিং প্রোডাক্ট</CardTitle>
          </CardHeader>
          <CardContent>
            {topProducts && topProducts.length > 0 ? (
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent">
                      #{i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.qty} পিস বিক্রি</p>
                    </div>
                    <p className="font-display text-sm font-bold text-foreground">৳{p.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <TrendingUp className="h-10 w-10 text-muted-foreground/20 mb-3" />
                <p className="text-muted-foreground text-sm">এখনও কোনো সেলস ডেটা নেই</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Status Cards */}
        <Card className="border-border/40 shadow-premium">
          <CardHeader>
            <CardTitle className="font-display text-lg font-bold">কুইক স্ট্যাটাস</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "পেন্ডিং", icon: Clock, status: "pending", color: "text-amber-600 bg-amber-50" },
                { label: "কনফার্মড", icon: CheckCircle, status: "confirmed", color: "text-blue-600 bg-blue-50" },
                { label: "ইন-রিভিউ", icon: FileSearch, status: "in_review", color: "text-orange-600 bg-orange-50" },
                { label: "প্রসেসিং", icon: Package, status: "processing", color: "text-purple-600 bg-purple-50" },
                { label: "শিপড", icon: Truck, status: "shipped", color: "text-indigo-600 bg-indigo-50" },
                { label: "ক্যান্সেলড", icon: XCircle, status: "cancelled", color: "text-red-600 bg-red-50" },
              ].map((item) => {
                const count = statusBreakdown?.find((s) => s.name === item.status)?.value || 0;
                return (
                  <button
                    key={item.status}
                    onClick={() => navigate(`/admin/orders?status=${item.status}`)}
                    className={`flex items-center gap-3 rounded-xl p-3 transition-all hover:scale-[1.02] ${item.color}`}
                  >
                    <item.icon className="h-5 w-5" />
                    <div className="text-left">
                      <p className="text-lg font-bold leading-none">{count}</p>
                      <p className="text-[11px] mt-0.5">{item.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/40 shadow-premium">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-display text-lg font-bold">সাম্প্রতিক অর্ডার</CardTitle>
            <button onClick={() => navigate("/admin/orders")} className="text-xs font-semibold text-accent hover:underline">
              সব দেখুন →
            </button>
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
                    <TableRow
                      key={order.id}
                      className="border-border/20 hover:bg-secondary/50 cursor-pointer"
                      onClick={() => navigate(`/admin/orders/${order.id}`)}
                    >
                      <TableCell className="font-mono text-xs font-medium">{order.order_number}</TableCell>
                      <TableCell className="text-sm">{order.customer_name}</TableCell>
                      <TableCell className="font-display text-sm font-semibold">৳{Number(order.total_amount).toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={`${statusColors[order.order_status] || ""} rounded-lg text-[10px] font-bold`} variant="outline">
                          {statusLabels[order.order_status] || order.order_status}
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
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-display text-lg font-bold">লো স্টক অ্যালার্ট</CardTitle>
            <button onClick={() => navigate("/admin/inventory")} className="text-xs font-semibold text-accent hover:underline">
              ইনভেন্টরি →
            </button>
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
