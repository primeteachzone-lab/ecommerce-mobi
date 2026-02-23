import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone, MessageCircle, Mail } from "lucide-react";

interface Props { order: any; items: any[]; }

export default function OrderOverviewTab({ order, items }: Props) {
  const address = typeof order.shipping_address === "object" ? order.shipping_address : {};

  return (
    <div className="space-y-4 mt-4">
      {/* Order Header */}
      <Card>
        <CardHeader><CardTitle className="text-base">অর্ডার তথ্য</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground text-xs">তারিখ</p>
            <p className="font-medium">{new Date(order.created_at).toLocaleString("bn-BD")}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">পেমেন্ট মেথড</p>
            <p className="font-medium">{order.payment_method}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">পেমেন্ট স্ট্যাটাস</p>
            <Badge variant="outline">{order.payment_status}</Badge>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">টোটাল</p>
            <p className="font-bold text-lg">৳{Number(order.total_amount).toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>

      {/* Customer Info */}
      <Card>
        <CardHeader><CardTitle className="text-base">কাস্টমার ইনফরমেশন</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground text-xs">নাম</p>
              <p className="font-medium">{order.customer_name}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">ফোন</p>
              <p className="font-medium">{order.customer_phone}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">ইমেইল</p>
              <p className="font-medium">{order.customer_email || "—"}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">ঠিকানা</p>
              <p className="font-medium">{(address as any)?.address || (address as any)?.city || "—"}</p>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <a href={`tel:${order.customer_phone}`}>
              <Button size="sm" variant="outline" className="gap-1.5">
                <Phone className="h-3.5 w-3.5" /> কল
              </Button>
            </a>
            <a href={`https://wa.me/88${order.customer_phone.replace(/^0/, "")}`} target="_blank" rel="noopener noreferrer">
              <Button size="sm" variant="outline" className="gap-1.5 text-green-600">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </Button>
            </a>
            {order.customer_email && (
              <a href={`mailto:${order.customer_email}`}>
                <Button size="sm" variant="outline" className="gap-1.5">
                  <Mail className="h-3.5 w-3.5" /> ইমেইল
                </Button>
              </a>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader><CardTitle className="text-base">প্রোডাক্ট ইনফরমেশন</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>প্রোডাক্ট</TableHead>
                <TableHead>ইউনিট প্রাইস</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead className="text-right">টোটাল</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.product_name}</TableCell>
                  <TableCell>৳{Number(item.unit_price).toLocaleString()}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell className="text-right font-medium">৳{Number(item.total_price).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-3 space-y-1 text-sm text-right">
            <p>সাবটোটাল: ৳{Number(order.subtotal).toLocaleString()}</p>
            <p>ডেলিভারি: ৳{Number(order.delivery_charge).toLocaleString()}</p>
            <p className="font-bold text-base">টোটাল: ৳{Number(order.total_amount).toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
