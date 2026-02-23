import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { Search, Eye, ClipboardPaste, Truck, Loader2, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const statusLabels: Record<string, string> = {
  pending: "পেন্ডিং",
  confirmed: "কনফার্মড",
  processing: "প্রসেসিং",
  shipped: "শিপড",
  delivered: "ডেলিভারড",
  cancelled: "ক্যান্সেলড",
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function AdminOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [courierPhone, setCourierPhone] = useState("");
  const [courierData, setCourierData] = useState<any>(null);
  const [courierLoading, setCourierLoading] = useState(false);
  const pageSize = 20;
  const navigate = useNavigate();
  const { toast } = useToast();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setCourierPhone(text.trim());
        toast({ title: "পেস্ট হয়েছে", description: text.trim() });
      }
    } catch {
      toast({ title: "পেস্ট করতে পারেনি", variant: "destructive" });
    }
  };

  const checkCourier = async (phone?: string) => {
    const phoneToCheck = phone || courierPhone;
    if (!phoneToCheck) return;
    setCourierLoading(true);
    setCourierData(null);
    try {
      const { data, error } = await supabase.functions.invoke('courier-check', {
        body: { phone: phoneToCheck },
      });
      if (error) throw error;
      setCourierData(data);
    } catch (err: any) {
      toast({ title: "কুরিয়ার চেক ব্যর্থ", description: err.message, variant: "destructive" });
    } finally {
      setCourierLoading(false);
    }
  };

  const { data, isLoading } = useQuery({
    queryKey: ["admin-orders", search, statusFilter, page],
    queryFn: async () => {
      let q = supabase
        .from("orders")
        .select("*", { count: "exact" })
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
      <h1 className="text-2xl font-bold">অর্ডার ম্যানেজমেন্ট</h1>

      {/* Courier Check Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Truck className="h-4 w-4" /> কুরিয়ার স্ট্যাটাস চেক</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                placeholder="ফোন নাম্বার লিখুন বা পেস্ট করুন..."
                value={courierPhone}
                onChange={(e) => setCourierPhone(e.target.value)}
                className="pr-10"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8"
                onClick={handlePaste}
                title="ক্লিপবোর্ড থেকে পেস্ট করুন"
              >
                <ClipboardPaste className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={() => checkCourier()} disabled={courierLoading || !courierPhone}>
              {courierLoading ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Truck className="h-4 w-4 mr-1" />}
              চেক করুন
            </Button>
          </div>

          {courierData && (
            <div className="pt-2">
              {courierData.courier_data ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {Object.entries(courierData.courier_data).map(([key, value]: [string, any]) => (
                    <div key={key} className="flex items-center gap-2 p-2 rounded-md border text-sm">
                      {value === true || value === "yes" ? (
                        <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-400 shrink-0" />
                      )}
                      <span className="capitalize text-xs">{key.replace(/_/g, ' ')}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {courierData.message || courierData.error || "কোনো ডেটা পাওয়া যায়নি।"}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="অর্ডার ID, নাম বা ফোন দিয়ে সার্চ..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="স্ট্যাটাস" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সব</SelectItem>
                <SelectItem value="pending">পেন্ডিং</SelectItem>
                <SelectItem value="confirmed">কনফার্মড</SelectItem>
                <SelectItem value="processing">প্রসেসিং</SelectItem>
                <SelectItem value="shipped">শিপড</SelectItem>
                <SelectItem value="delivered">ডেলিভারড</SelectItem>
                <SelectItem value="cancelled">ক্যান্সেলড</SelectItem>
              </SelectContent>
            </Select>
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
                    <TableHead>অর্ডার আইডি</TableHead>
                    <TableHead>কাস্টমার</TableHead>
                    <TableHead>ফোন</TableHead>
                    <TableHead>টোটাল</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                    <TableHead>তারিখ</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.orders.map((order: any) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-xs">{order.order_number}</TableCell>
                      <TableCell>{order.customer_name}</TableCell>
                      <TableCell>
                        <span className="mr-1">{order.customer_phone}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 inline-flex"
                          onClick={() => checkCourier(order.customer_phone)}
                          title="কুরিয়ার চেক"
                        >
                          <Truck className="h-3 w-3" />
                        </Button>
                      </TableCell>
                      <TableCell>৳{Number(order.total_amount).toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[order.order_status] || ""} variant="outline">
                          {statusLabels[order.order_status] || order.order_status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">{new Date(order.created_at).toLocaleDateString("bn-BD")}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/orders/${order.id}`)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {data?.orders.length === 0 && (
                    <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">কোনো অর্ডার নেই</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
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
    </div>
  );
}
