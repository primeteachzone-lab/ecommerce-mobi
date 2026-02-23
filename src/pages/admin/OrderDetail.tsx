import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Truck, Loader2, CheckCircle, XCircle, ClipboardPaste } from "lucide-react";
import { Input } from "@/components/ui/input";

const statusFlow = ["pending", "confirmed", "processing", "shipped", "delivered"];
const statusLabels: Record<string, string> = {
  pending: "পেন্ডিং", confirmed: "কনফার্মড", processing: "প্রসেসিং",
  shipped: "শিপড", delivered: "ডেলিভারড", cancelled: "ক্যান্সেলড",
};

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [courierData, setCourierData] = useState<any>(null);
  const [courierLoading, setCourierLoading] = useState(false);
  const [courierPhone, setCourierPhone] = useState("");

  const { data: order } = useQuery({
    queryKey: ["admin-order", id],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("*").eq("id", id).single();
      return data;
    },
  });

  const { data: items } = useQuery({
    queryKey: ["admin-order-items", id],
    queryFn: async () => {
      const { data } = await supabase.from("order_items").select("*").eq("order_id", id);
      return data || [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async (status: string) => {
      const { error } = await supabase.from("orders").update({ order_status: status as any }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-order", id] });
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
      toast({ title: "স্ট্যাটাস আপডেট হয়েছে" });
    },
  });

  const checkCourier = async (phone?: string) => {
    const phoneToCheck = phone || courierPhone || order?.customer_phone;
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

  if (!order) return <p className="text-center py-8">লোড হচ্ছে...</p>;

  const address = typeof order.shipping_address === "object" ? order.shipping_address : {};

  return (
    <div className="space-y-4 max-w-4xl">
      <Button variant="ghost" onClick={() => navigate("/admin/orders")}>
        <ArrowLeft className="mr-2 h-4 w-4" /> অর্ডার লিস্ট
      </Button>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">অর্ডার: {order.order_number}</h1>
        <Select value={order.order_status} onValueChange={(v) => updateStatus.mutate(v)}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            {[...statusFlow, "cancelled"].map((s) => (
              <SelectItem key={s} value={s}>{statusLabels[s]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status timeline */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {statusFlow.map((s, i) => {
          const idx = statusFlow.indexOf(order.order_status);
          const done = i <= idx;
          return (
            <div key={s} className="flex items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {i + 1}
              </div>
              <span className="text-xs whitespace-nowrap">{statusLabels[s]}</span>
              {i < statusFlow.length - 1 && <div className={`w-8 h-0.5 ${done ? "bg-primary" : "bg-muted"}`} />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>কাস্টমার তথ্য</CardTitle></CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p><strong>নাম:</strong> {order.customer_name}</p>
            <p><strong>ফোন:</strong> {order.customer_phone}
              <Button variant="outline" size="sm" className="ml-2" onClick={() => checkCourier(order.customer_phone)} disabled={courierLoading}>
                {courierLoading ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Truck className="h-3 w-3 mr-1" />}
                কুরিয়ার চেক
              </Button>
            </p>
            <p><strong>ইমেইল:</strong> {order.customer_email || "—"}</p>
            <p><strong>ঠিকানা:</strong> {(address as any)?.address || (address as any)?.city || "—"}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>পেমেন্ট তথ্য</CardTitle></CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p><strong>সাবটোটাল:</strong> ৳{Number(order.subtotal).toLocaleString()}</p>
            <p><strong>ডেলিভারি চার্জ:</strong> ৳{Number(order.delivery_charge).toLocaleString()}</p>
            <p><strong>টোটাল:</strong> ৳{Number(order.total_amount).toLocaleString()}</p>
            <p><strong>পেমেন্ট মেথড:</strong> {order.payment_method}</p>
            <p><strong>পেমেন্ট স্ট্যাটাস:</strong> <Badge variant="outline">{order.payment_status}</Badge></p>
          </CardContent>
        </Card>
      </div>

      {/* Courier Check with Paste */}
      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Truck className="h-4 w-4" /> কুরিয়ার স্ট্যাটাস চেক</CardTitle></CardHeader>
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
        </CardContent>
      </Card>

      {courierData && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5" /> কুরিয়ার স্ট্যাটাস</CardTitle></CardHeader>
          <CardContent>
            {courierData.courier_data ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(courierData.courier_data).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex items-center gap-2 p-2 rounded-md border text-sm">
                    {value === true || value === "yes" ? (
                      <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-400 shrink-0" />
                    )}
                    <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {courierData.message || courierData.error || "কোনো ডেটা পাওয়া যায়নি।"}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>অর্ডারড আইটেমস</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>প্রোডাক্ট</TableHead>
                <TableHead>ইউনিট প্রাইস</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>টোটাল</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items?.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell>{item.product_name}</TableCell>
                  <TableCell>৳{Number(item.unit_price).toLocaleString()}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>৳{Number(item.total_price).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
