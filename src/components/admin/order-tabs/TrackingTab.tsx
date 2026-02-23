import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Truck, RefreshCw, Bell, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Props { order: any; }

const trackingSteps = [
  { key: "pickup", label: "পিকআপ" },
  { key: "hub", label: "হাব" },
  { key: "destination", label: "গন্তব্য" },
  { key: "out_for_delivery", label: "আউট ফর ডেলিভারি" },
  { key: "delivered", label: "ডেলিভারড" },
];

function getTrackingStep(status: string) {
  switch (status) {
    case "shipped": return 1;
    case "delivered": return 5;
    default: return 0;
  }
}

export default function OrderTrackingTab({ order }: Props) {
  const { toast } = useToast();
  const shipping = typeof order.shipping_address === "object" ? order.shipping_address : {};
  const currentStep = getTrackingStep(order.order_status);
  const progressPercent = (currentStep / (trackingSteps.length - 1)) * 100;

  return (
    <div className="space-y-4 mt-4">
      {/* Tracking Header */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Truck className="h-4 w-4" /> ট্র্যাকিং ইনফো
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <p className="text-xs text-muted-foreground">কুরিয়ার</p>
              <p className="font-medium">{shipping?.courier_company || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ট্র্যাকিং নম্বর</p>
              <p className="font-mono font-medium">{shipping?.tracking_number || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ডেলিভারি টাইপ</p>
              <p className="font-medium">{shipping?.delivery_type || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">শেষ আপডেট</p>
              <p className="font-medium">{new Date(order.updated_at).toLocaleString("bn-BD")}</p>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="gap-1.5"
              onClick={() => toast({ title: "রিফ্রেশ করা হয়েছে" })}>
              <RefreshCw className="h-3.5 w-3.5" /> ম্যানুয়াল রিফ্রেশ
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5"
              onClick={() => toast({ title: "কাস্টমারকে নোটিফাই করা হয়েছে" })}>
              <Bell className="h-3.5 w-3.5" /> কাস্টমারকে নোটিফাই
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Progress Bar */}
      <Card>
        <CardHeader><CardTitle className="text-base">শিপমেন্ট প্রগ্রেস</CardTitle></CardHeader>
        <CardContent>
          <Progress value={progressPercent} className="h-2 mb-4" />
          <div className="flex justify-between">
            {trackingSteps.map((step, i) => {
              const done = i < currentStep;
              const active = i === currentStep;
              return (
                <div key={step.key} className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    done ? "bg-primary text-primary-foreground" :
                    active ? "bg-primary/20 text-primary border-2 border-primary" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </div>
                  <span className={`text-xs text-center ${active ? "font-bold text-primary" : "text-muted-foreground"}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader><CardTitle className="text-base">ট্র্যাকিং টাইমলাইন</CardTitle></CardHeader>
        <CardContent>
          {currentStep === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              <MapPin className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              এখনও শিপমেন্ট শুরু হয়নি। কুরিয়ার ট্যাব থেকে কুরিয়ারে ট্রান্সফার করুন।
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">শিপমেন্ট শুরু হয়েছে</p>
                  <p className="text-xs text-muted-foreground">{new Date(order.updated_at).toLocaleString("bn-BD")}</p>
                  <p className="text-xs text-muted-foreground">কুরিয়ার: {shipping?.courier_company || "—"}</p>
                </div>
              </div>
              {order.order_status === "delivered" && (
                <div className="flex gap-3 items-start">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-green-600">ডেলিভারি সম্পন্ন</p>
                    <p className="text-xs text-muted-foreground">{new Date(order.updated_at).toLocaleString("bn-BD")}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
