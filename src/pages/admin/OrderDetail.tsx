import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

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
            <p><strong>ফোন:</strong> {order.customer_phone}</p>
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
