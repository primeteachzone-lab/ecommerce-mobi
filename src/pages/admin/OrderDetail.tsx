import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import OrderOverviewTab from "@/components/admin/order-tabs/OverviewTab";
import OrderConfirmationTab from "@/components/admin/order-tabs/ConfirmationTab";
import OrderCourierTab from "@/components/admin/order-tabs/CourierTab";
import OrderTrackingTab from "@/components/admin/order-tabs/TrackingTab";
import OrderDeliveryTab from "@/components/admin/order-tabs/DeliveryTab";
import OrderHistoryTab from "@/components/admin/order-tabs/HistoryTab";

const statusLabels: Record<string, string> = {
  pending: "পেন্ডিং", confirmed: "কনফার্মড", in_review: "ইন-রিভিউ", processing: "প্রসেসিং",
  shipped: "শিপড", delivered: "ডেলিভারড", cancelled: "ক্যান্সেলড",
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  in_review: "bg-amber-100 text-amber-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const qc = useQueryClient();

  const { data: order, isLoading } = useQuery({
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
      await supabase.from("order_history" as any).insert({
        order_id: id, action: "status_changed",
        details: `স্ট্যাটাস পরিবর্তন: ${statusLabels[status] || status}`, staff_name: "Admin"
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-order", id] });
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
      toast({ title: "স্ট্যাটাস আপডেট হয়েছে" });
    },
  });

  if (isLoading || !order) return <p className="text-center py-8">লোড হচ্ছে...</p>;

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/orders")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">অর্ডার: {order.order_number}</h1>
            <p className="text-xs text-muted-foreground">
              {new Date(order.created_at).toLocaleString("bn-BD")}
            </p>
          </div>
        </div>
        <Badge className={`text-sm px-3 py-1 ${statusColors[order.order_status] || ""}`} variant="outline">
          {statusLabels[order.order_status] || order.order_status}
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">🧾 ওভারভিউ</TabsTrigger>
          <TabsTrigger value="confirmation" className="text-xs sm:text-sm">📌 কনফার্মেশন</TabsTrigger>
          <TabsTrigger value="courier" className="text-xs sm:text-sm">🚚 কুরিয়ার</TabsTrigger>
          <TabsTrigger value="tracking" className="text-xs sm:text-sm">📍 ট্র্যাকিং</TabsTrigger>
          <TabsTrigger value="delivery" className="text-xs sm:text-sm">📦 ডেলিভারি</TabsTrigger>
          <TabsTrigger value="history" className="text-xs sm:text-sm">📋 হিস্টোরি</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <OrderOverviewTab order={order} items={items || []} />
        </TabsContent>
        <TabsContent value="confirmation">
          <OrderConfirmationTab order={order} onStatusChange={(s) => updateStatus.mutate(s)} loading={updateStatus.isPending} />
        </TabsContent>
        <TabsContent value="courier">
          <OrderCourierTab order={order} onStatusChange={(s) => updateStatus.mutate(s)} />
        </TabsContent>
        <TabsContent value="tracking">
          <OrderTrackingTab order={order} />
        </TabsContent>
        <TabsContent value="delivery">
          <OrderDeliveryTab order={order} onStatusChange={(s) => updateStatus.mutate(s)} />
        </TabsContent>
        <TabsContent value="history">
          <OrderHistoryTab orderId={order.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
