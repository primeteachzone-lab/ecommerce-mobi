import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Truck, Loader2 } from "lucide-react";

interface Props {
  order: any;
  onStatusChange: (status: string) => void;
}

export default function OrderCourierTab({ order, onStatusChange }: Props) {
  const shippingData = typeof order.shipping_address === "object" ? order.shipping_address : {};
  const [courier, setCourier] = useState(shippingData?.courier_company || "");
  const [tracking, setTracking] = useState(shippingData?.tracking_number || "");
  const [deliveryType, setDeliveryType] = useState(shippingData?.delivery_type || "standard");
  const [weight, setWeight] = useState(shippingData?.weight || "");
  const [specialNote, setSpecialNote] = useState(shippingData?.special_note || "");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const handleTransfer = async () => {
    setSaving(true);
    try {
      const updatedAddress = {
        ...shippingData,
        courier_company: courier,
        tracking_number: tracking,
        delivery_type: deliveryType,
        weight,
        special_note: specialNote,
      };
      const { error } = await supabase.from("orders")
        .update({ shipping_address: updatedAddress, order_status: "shipped" as any })
        .eq("id", order.id);
      if (error) throw error;

      await supabase.from("order_history" as any).insert({
        order_id: order.id,
        action: "courier_booked",
        details: `কুরিয়ার: ${courier}, ট্র্যাকিং: ${tracking}, ডেলিভারি: ${deliveryType}`,
        staff_name: "Admin"
      });

      toast({ title: "কুরিয়ারে ট্রান্সফার সম্পন্ন" });
      onStatusChange("shipped");
    } catch (err: any) {
      toast({ title: "ট্রান্সফার ব্যর্থ", description: err.message, variant: "destructive" });
    } finally { setSaving(false); }
  };

  return (
    <div className="space-y-4 mt-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Truck className="h-4 w-4" /> কুরিয়ার ট্রান্সফার ফর্ম
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs">কুরিয়ার কোম্পানি</Label>
              <Select value={courier} onValueChange={setCourier}>
                <SelectTrigger><SelectValue placeholder="সিলেক্ট করুন" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="redx">RedX</SelectItem>
                  <SelectItem value="pathao">Pathao</SelectItem>
                  <SelectItem value="paperfly">Paperfly</SelectItem>
                  <SelectItem value="sundarban">Sundarban</SelectItem>
                  <SelectItem value="steadfast">Steadfast</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">ট্র্যাকিং নম্বর</Label>
              <Input value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="ট্র্যাকিং নম্বর..." />
            </div>
          </div>

          <div>
            <Label className="text-xs mb-2 block">ডেলিভারি টাইপ</Label>
            <RadioGroup value={deliveryType} onValueChange={setDeliveryType} className="flex gap-4">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="express" id="express" />
                <Label htmlFor="express" className="text-sm">এক্সপ্রেস (২৪-৪৮ ঘণ্টা)</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="standard" id="standard" />
                <Label htmlFor="standard" className="text-sm">স্ট্যান্ডার্ড (৩-৫ দিন)</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="economy" id="economy" />
                <Label htmlFor="economy" className="text-sm">ইকোনমি (৫-৭ দিন)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs">ওজন (কেজি)</Label>
              <Input type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="0.5" />
            </div>
          </div>

          <div>
            <Label className="text-xs">স্পেশাল ইনস্ট্রাকশন</Label>
            <Textarea value={specialNote} onChange={(e) => setSpecialNote(e.target.value)}
              placeholder="ডেলিভারি সম্পর্কিত বিশেষ নির্দেশনা..." rows={2} />
          </div>

          <Button onClick={handleTransfer} disabled={saving || !courier} className="gap-1.5">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Truck className="h-4 w-4" />}
            🚀 কুরিয়ারে ট্রান্সফার করুন
          </Button>
          <p className="text-xs text-muted-foreground">
            ⚡ ট্রান্সফার করলে অর্ডার স্ট্যাটাস 'শিপড' হবে
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
