import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Pause } from "lucide-react";

interface OrderConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: any;
  onConfirm: (note: string) => void;
  onCancel: (note: string) => void;
  onHold: (note: string) => void;
  loading?: boolean;
}

export default function OrderConfirmModal({
  open, onOpenChange, order, onConfirm, onCancel, onHold, loading
}: OrderConfirmModalProps) {
  const [checks, setChecks] = useState({ payment: false, stock: false, phone: false, contacted: false });
  const [note, setNote] = useState("");

  const toggleCheck = (key: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const allChecked = Object.values(checks).every(Boolean);

  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            অর্ডার কনফার্মেশন
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-3 space-y-1 text-sm">
            <p><strong>অর্ডার:</strong> {order.order_number}</p>
            <p><strong>কাস্টমার:</strong> {order.customer_name}</p>
            <p><strong>টোটাল:</strong> ৳{Number(order.total_amount).toLocaleString()}</p>
            <p><strong>পেমেন্ট:</strong> <Badge variant="outline" className="ml-1">{order.payment_method}</Badge></p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium">কনফার্মেশন চেকলিস্ট:</p>
            {[
              { key: "payment" as const, label: "পেমেন্ট ভেরিফাই করা হয়েছে" },
              { key: "stock" as const, label: "প্রোডাক্ট স্টকে আছে" },
              { key: "phone" as const, label: "কাস্টমারের ফোন নম্বর সঠিক" },
              { key: "contacted" as const, label: "কাস্টমারের সাথে যোগাযোগ করা হয়েছে" },
            ].map(item => (
              <label key={item.key} className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox checked={checks[item.key]} onCheckedChange={() => toggleCheck(item.key)} />
                {item.label}
              </label>
            ))}
          </div>

          <div>
            <p className="text-sm font-medium mb-1">নোট (ঐচ্ছিক):</p>
            <Textarea
              placeholder="কনফার্মেশন নোট লিখুন..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="destructive"
              size="sm"
              className="flex-1"
              onClick={() => { onCancel(note); setNote(""); }}
              disabled={loading}
            >
              <XCircle className="h-4 w-4 mr-1" /> ক্যান্সেল
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => { onHold(note); setNote(""); }}
              disabled={loading}
            >
              <Pause className="h-4 w-4 mr-1" /> অন হোল্ড
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={() => { onConfirm(note); setNote(""); }}
              disabled={loading || !allChecked}
            >
              <CheckCircle className="h-4 w-4 mr-1" /> কনফার্ম
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
