import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import {
  Search, Eye, ClipboardPaste, Truck, Loader2, ChevronDown, ChevronUp, X, Package,
  Phone, MessageCircle, CheckCircle, ShoppingCart, Clock, PackageCheck, Ban
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CourierResultCards from "@/components/admin/CourierResultCards";
import OrderConfirmModal from "@/components/admin/OrderConfirmModal";

const statusLabels: Record<string, string> = {
  pending: "পেন্ডিং", confirmed: "কনফার্মড", processing: "প্রসেসিং",
  shipped: "শিপড", delivered: "ডেলিভারড", cancelled: "ক্যান্সেলড",
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const statusDotColors: Record<string, string> = {
  pending: "bg-red-500",
  confirmed: "bg-blue-500",
  processing: "bg-purple-500",
  shipped: "bg-indigo-700",
  delivered: "bg-green-500",
  cancelled: "bg-gray-800",
};

const statusIcons: Record<string, React.ReactNode> = {
  all: <ShoppingCart className="h-3.5 w-3.5" />,
  pending: <Clock className="h-3.5 w-3.5" />,
  confirmed: <CheckCircle className="h-3.5 w-3.5" />,
  processing: <Package className="h-3.5 w-3.5" />,
  shipped: <Truck className="h-3.5 w-3.5" />,
  delivered: <PackageCheck className="h-3.5 w-3.5" />,
  cancelled: <Ban className="h-3.5 w-3.5" />,
};

interface CourierCacheEntry { data: any; loading: boolean; }

export default function AdminOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [courierPhone, setCourierPhone] = useState("");
  const [courierData, setCourierData] = useState<any>(null);
  const [courierLoading, setCourierLoading] = useState(false);
  const [courierResults, setCourierResults] = useState<Record<string, CourierCacheEntry>>({});
  const [expandedCourier, setExpandedCourier] = useState<string | null>(null);
  const [confirmOrder, setConfirmOrder] = useState<any>(null);
  const pageSize = 20;
  const navigate = useNavigate();
  const { toast } = useToast();
  const qc = useQueryClient();

  // Fetch all orders for stats (no pagination)
  const { data: allOrders } = useQuery({
    queryKey: ["admin-orders-stats"],
    queryFn: async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const { data } = await supabase.from("orders").select("order_status, created_at");
      return data || [];
    },
  });

  const statusCounts = allOrders?.reduce((acc: Record<string, number>, o: any) => {
    acc[o.order_status] = (acc[o.order_status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const todayCount = allOrders?.filter((o: any) => {
    const d = new Date(o.created_at);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length || 0;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) { setCourierPhone(text.trim()); toast({ title: "পেস্ট হয়েছে", description: text.trim() }); }
    } catch { toast({ title: "পেস্ট করতে পারেনি", variant: "destructive" }); }
  };

  const checkCourier = async (phone?: string) => {
    const p = phone || courierPhone;
    if (!p) return;
    setCourierLoading(true); setCourierData(null);
    try {
      const { data, error } = await supabase.functions.invoke('courier-check', { body: { phone: p } });
      if (error) throw error;
      setCourierData(data);
    } catch (err: any) {
      toast({ title: "কুরিয়ার চেক ব্যর্থ", description: err.message, variant: "destructive" });
    } finally { setCourierLoading(false); }
  };

  const checkCourierInline = async (orderId: string, phone: string) => {
    if (courierResults[orderId]?.data) {
      setExpandedCourier(expandedCourier === orderId ? null : orderId);
      return;
    }
    setCourierResults(prev => ({ ...prev, [orderId]: { data: null, loading: true } }));
    try {
      const { data, error } = await supabase.functions.invoke('courier-check', { body: { phone } });
      if (error) throw error;
      setCourierResults(prev => ({ ...prev, [orderId]: { data, loading: false } }));
      setExpandedCourier(orderId);
    } catch (err: any) {
      toast({ title: "কুরিয়ার চেক ব্যর্থ", description: err.message, variant: "destructive" });
      setCourierResults(prev => ({ ...prev, [orderId]: { data: null, loading: false } }));
    }
  };

  const getMiniStats = (orderId: string) => {
    const entry = courierResults[orderId];
    if (!entry?.data?.courierData?.summary) return null;
    const s = entry.data.courierData.summary;
    return { total: s.total_parcel, cancelled: s.cancelled_parcel, successRate: s.success_ratio };
  };

  const updateStatusMutation = useMutation({
    mutationFn: async ({ orderId, status, note }: { orderId: string; status: string; note?: string }) => {
      const { error } = await supabase.from("orders").update({ order_status: status as any }).eq("id", orderId);
      if (error) throw error;
      if (note) {
        await supabase.from("order_notes" as any).insert({ order_id: orderId, note, staff_name: "Admin" });
      }
      await supabase.from("order_history" as any).insert({
        order_id: orderId, action: "status_changed",
        details: `স্ট্যাটাস পরিবর্তন: ${status}${note ? ` — ${note}` : ""}`, staff_name: "Admin"
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
      qc.invalidateQueries({ queryKey: ["admin-orders-stats"] });
      toast({ title: "স্ট্যাটাস আপডেট হয়েছে" });
      setConfirmOrder(null);
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ["admin-orders", search, statusFilter, page],
    queryFn: async () => {
      let q = supabase.from("orders").select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);
      if (search) q = q.or(`order_number.ilike.%${search}%,customer_name.ilike.%${search}%,customer_phone.ilike.%${search}%`);
      if (statusFilter !== "all") q = q.eq("order_status", statusFilter as any);
      const { data, count } = await q;
      return { orders: data || [], total: count || 0 };
    },
  });

  const totalPages = Math.ceil((data?.total || 0) / pageSize);

  return (
    <div className="space-y-4">
      {/* Header Stats Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShoppingCart className="h-6 w-6" /> অর্ডার ম্যানেজমেন্ট
        </h1>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" className="text-sm px-3 py-1 gap-1.5">
            <Clock className="h-3.5 w-3.5" /> আজ: {todayCount}টি
          </Badge>
          <Badge variant="outline" className="text-sm px-3 py-1 gap-1.5 border-yellow-300 text-yellow-700 bg-yellow-50">
            <Clock className="h-3.5 w-3.5" /> পেন্ডিং: {statusCounts.pending || 0}টি
          </Badge>
          <Badge variant="outline" className="text-sm px-3 py-1 gap-1.5 border-green-300 text-green-700 bg-green-50">
            <PackageCheck className="h-3.5 w-3.5" /> ডেলিভারড: {statusCounts.delivered || 0}টি
          </Badge>
        </div>
      </div>

      {/* Courier Check Section */}
      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Truck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">কুরিয়ার স্ট্যাটাস চেকার</CardTitle>
              <CardDescription>ফোন নম্বর দিয়ে কাস্টমারের কুরিয়ার হিস্টোরি দেখুন</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input placeholder="ফোন নাম্বার লিখুন বা পেস্ট করুন..." value={courierPhone}
                onChange={(e) => setCourierPhone(e.target.value)} className="pr-10" />
              <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8"
                onClick={handlePaste} title="ক্লিপবোর্ড থেকে পেস্ট করুন">
                <ClipboardPaste className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={() => checkCourier()} disabled={courierLoading || !courierPhone}>
              {courierLoading ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Truck className="h-4 w-4 mr-1" />}
              চেক করুন
            </Button>
          </div>
          {courierData && <div className="pt-2"><CourierResultCards data={courierData} /></div>}
        </CardContent>
      </Card>

      {/* Status Filter Tags */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "all", label: "সব", count: allOrders?.length || 0 },
          { key: "pending", label: "পেন্ডিং", count: statusCounts.pending || 0 },
          { key: "confirmed", label: "কনফার্মড", count: statusCounts.confirmed || 0 },
          { key: "processing", label: "প্রসেসিং", count: statusCounts.processing || 0 },
          { key: "shipped", label: "শিপড", count: statusCounts.shipped || 0 },
          { key: "delivered", label: "ডেলিভারড", count: statusCounts.delivered || 0 },
          { key: "cancelled", label: "ক্যান্সেলড", count: statusCounts.cancelled || 0 },
        ].map(f => (
          <Button
            key={f.key}
            variant={statusFilter === f.key ? "default" : "outline"}
            size="sm"
            className="gap-1.5"
            onClick={() => { setStatusFilter(f.key); setPage(0); }}
          >
            {statusIcons[f.key]}
            {f.label}
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">{f.count}</Badge>
          </Button>
        ))}
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="অর্ডার ID, নাম বা ফোন দিয়ে সার্চ..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="pl-9" />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-center py-8 text-muted-foreground">লোড হচ্ছে...</p>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-6"></TableHead>
                    <TableHead>অর্ডার</TableHead>
                    <TableHead>কাস্টমার</TableHead>
                    <TableHead>ফোন</TableHead>
                    <TableHead>টোটাল</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                    <TableHead>অ্যাকশন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.orders.map((order: any) => {
                    const entry = courierResults[order.id];
                    const miniStats = getMiniStats(order.id);
                    const isExpanded = expandedCourier === order.id;

                    return (
                      <> 
                        <TableRow key={order.id}>
                          {/* Color dot */}
                          <TableCell className="pr-0">
                            <div className={`w-2.5 h-2.5 rounded-full ${statusDotColors[order.order_status] || "bg-gray-400"}`} />
                          </TableCell>
                          <TableCell>
                            <span className="font-mono text-xs font-medium">{order.order_number}</span>
                            <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleDateString("bn-BD")}</p>
                          </TableCell>
                          <TableCell className="font-medium">{order.customer_name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 flex-wrap">
                              <span className="text-sm">{order.customer_phone}</span>
                              <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0"
                                onClick={() => checkCourierInline(order.id, order.customer_phone)}
                                disabled={entry?.loading} title="কুরিয়ার চেক">
                                {entry?.loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Truck className="h-3 w-3" />}
                              </Button>
                              {miniStats && (
                                <div className="flex items-center gap-1">
                                  <Badge variant="outline" className="text-xs px-1.5 py-0 h-5 gap-1 font-mono">
                                    <Package className="h-2.5 w-2.5" />{miniStats.total}/{miniStats.cancelled}
                                  </Badge>
                                  <Badge variant="outline" className={`text-xs px-1.5 py-0 h-5 font-mono ${
                                    miniStats.successRate >= 80 ? "border-green-300 text-green-700 bg-green-50" :
                                    miniStats.successRate >= 50 ? "border-yellow-300 text-yellow-700 bg-yellow-50" :
                                    "border-red-300 text-red-700 bg-red-50"
                                  }`}>{miniStats.successRate}%</Badge>
                                  <Button variant="ghost" size="icon" className="h-5 w-5"
                                    onClick={() => setExpandedCourier(isExpanded ? null : order.id)}>
                                    {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                                  </Button>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold">৳{Number(order.total_amount).toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge className={statusColors[order.order_status] || ""} variant="outline">
                              {statusLabels[order.order_status] || order.order_status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <a href={`tel:${order.customer_phone}`} title="কল করুন">
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-green-600">
                                  <Phone className="h-3.5 w-3.5" />
                                </Button>
                              </a>
                              <a href={`https://wa.me/88${order.customer_phone.replace(/^0/, "")}`} target="_blank" rel="noopener noreferrer" title="WhatsApp">
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-green-500">
                                  <MessageCircle className="h-3.5 w-3.5" />
                                </Button>
                              </a>
                              {order.order_status === "pending" && (
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-primary"
                                  onClick={() => setConfirmOrder(order)} title="কুইক কনফার্ম">
                                  <CheckCircle className="h-3.5 w-3.5" />
                                </Button>
                              )}
                              <Button variant="ghost" size="icon" className="h-7 w-7"
                                onClick={() => navigate(`/admin/orders/${order.id}`)}>
                                <Eye className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>

                        {isExpanded && entry?.data && (
                          <TableRow key={`${order.id}-courier`} className="bg-muted/30 hover:bg-muted/30">
                            <TableCell colSpan={7} className="p-4">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-sm font-semibold flex items-center gap-2">
                                  <Truck className="h-4 w-4 text-primary" /> কুরিয়ার ডিটেইলস — {order.customer_phone}
                                </h4>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setExpandedCourier(null)}>
                                  <X className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                              <CourierResultCards data={entry.data} />
                            </TableCell>
                          </TableRow>
                        )}
                      </>
                    );
                  })}
                  {data?.orders.length === 0 && (
                    <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">কোনো অর্ডার নেই</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>

              {/* Quick Stats Footer */}
              <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground flex flex-wrap gap-3">
                  <span>📊 কুইক স্ট্যাটস:</span>
                  {Object.entries(statusLabels).map(([k, v]) => (
                    <span key={k} className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${statusDotColors[k]}`} />
                      {v}: {statusCounts[k] || 0}
                    </span>
                  ))}
                </p>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-4">
                  <p className="text-sm text-muted-foreground">মোট {data?.total}টি অর্ডার</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>আগের</Button>
                    <span className="text-sm py-1 px-2">{page + 1}/{totalPages}</span>
                    <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>পরের</Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Confirm Modal */}
      <OrderConfirmModal
        open={!!confirmOrder}
        onOpenChange={(open) => !open && setConfirmOrder(null)}
        order={confirmOrder}
        loading={updateStatusMutation.isPending}
        onConfirm={(note) => updateStatusMutation.mutate({ orderId: confirmOrder.id, status: "confirmed", note })}
        onCancel={(note) => updateStatusMutation.mutate({ orderId: confirmOrder.id, status: "cancelled", note })}
        onHold={(note) => {
          if (note) {
            supabase.from("order_notes" as any).insert({ order_id: confirmOrder.id, note: `অন হোল্ড: ${note}`, staff_name: "Admin" });
          }
          toast({ title: "অন হোল্ড নোট সেভ হয়েছে" });
          setConfirmOrder(null);
        }}
      />
    </div>
  );
}
