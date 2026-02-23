import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Pause, AlertTriangle } from "lucide-react";

interface Props {
  order: any;
  onStatusChange: (status: string) => void;
  loading?: boolean;
}

export default function OrderConfirmationTab({ order, onStatusChange, loading }: Props) {
  const [checks, setChecks] = useState({ payment: false, stock: false, phone: false, contacted: false });
  const [note, setNote] = useState("");
  const { toast } = useToast();

  const allChecked = Object.values(checks).every(Boolean);

  const saveNote = async () => {
    if (!note.trim()) return;
    await supabase.from("order_notes" as any).insert({
      order_id: order.id, note, staff_name: "Admin"
    });
    toast({ title: "নোট সেভ হয়েছে" });
    setNote("");
  };

  return (
    <div className="space-y-4 mt-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            অর্ডার কনফার্ম করার আগে চেকলিস্ট
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "payment" as const, label: "পেমেন্ট ভেরিফাই করা হয়েছে" },
            { key: "stock" as const, label: "প্রোডাক্ট স্টকে আছে" },
            { key: "phone" as const, label: "কাস্টমারের ফোন নম্বর সঠিক" },
            { key: "contacted" as const, label: "কাস্টমারের সাথে যোগাযোগ করা হয়েছে" },
          ].map(item => (
            <label key={item.key} className="flex items-center gap-3 text-sm cursor-pointer p-2 rounded hover:bg-muted/50">
              <Checkbox checked={checks[item.key]} onCheckedChange={() => setChecks(p => ({ ...p, [item.key]: !p[item.key] }))} />
              {item.label}
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">নোট যোগ করুন</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <Textarea placeholder="কনফার্মেশন বা ক্যান্সেলেশন নোট..." value={note}
            onChange={(e) => setNote(e.target.value)} rows={3} />
          <Button variant="outline" size="sm" onClick={saveNote} disabled={!note.trim()}>সেভ নোট</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-3 flex-wrap">
            <Button className="gap-1.5" onClick={() => onStatusChange("confirmed")}
              disabled={loading || !allChecked}>
              <CheckCircle className="h-4 w-4" /> অর্ডার কনফার্ম করুন
            </Button>
            <Button variant="destructive" className="gap-1.5" onClick={() => onStatusChange("cancelled")} disabled={loading}>
              <XCircle className="h-4 w-4" /> ক্যান্সেল করুন
            </Button>
            <Button variant="outline" className="gap-1.5" onClick={saveNote} disabled={loading}>
              <Pause className="h-4 w-4" /> অন হোল্ড
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            ⚡ কনফার্ম করলে পরবর্তী ধাপে যাবে: কুরিয়ার বুকিং
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
