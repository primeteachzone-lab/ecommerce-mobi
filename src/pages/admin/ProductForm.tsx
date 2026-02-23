import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Plus, X } from "lucide-react";

interface SpecItem {
  label: string;
  value: string;
}

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = !!id && id !== "new";
  const navigate = useNavigate();
  const { toast } = useToast();
  const qc = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    brand: "",
    regular_price: 0,
    sale_price: null as number | null,
    cost_price: null as number | null,
    stock_quantity: 0,
    low_stock_alert: 5,
    description: "",
    status: "active" as string,
    featured: false,
    tags: [] as string[],
    images: [] as string[],
  });
  const [specs, setSpecs] = useState<SpecItem[]>([{ label: "", value: "" }]);
  const [tagInput, setTagInput] = useState("");
  const [imageInput, setImageInput] = useState("");

  const { data: existing } = useQuery({
    queryKey: ["admin-product", id],
    queryFn: async () => {
      if (!isEdit) return null;
      const { data } = await supabase.from("products").select("*").eq("id", id).single();
      return data;
    },
    enabled: isEdit,
  });

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        sku: existing.sku || "",
        category: existing.category || "",
        brand: existing.brand || "",
        regular_price: Number(existing.regular_price),
        sale_price: existing.sale_price ? Number(existing.sale_price) : null,
        cost_price: existing.cost_price ? Number(existing.cost_price) : null,
        stock_quantity: existing.stock_quantity,
        low_stock_alert: existing.low_stock_alert || 5,
        description: existing.description || "",
        status: existing.status || "active",
        featured: existing.featured || false,
        tags: existing.tags || [],
        images: existing.images || [],
      });
      setSpecs(
        Array.isArray(existing.specifications) && existing.specifications.length > 0
          ? (existing.specifications as unknown as SpecItem[])
          : [{ label: "", value: "" }]
      );
    }
  }, [existing]);

  const mutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        specifications: specs.filter((s) => s.label && s.value) as any,
      };
      if (isEdit) {
        const { error } = await supabase.from("products").update(payload as any).eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("products").insert(payload as any);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      toast({ title: "সফল", description: isEdit ? "প্রোডাক্ট আপডেট হয়েছে" : "প্রোডাক্ট তৈরি হয়েছে" });
      navigate("/admin/products");
    },
    onError: (e: any) => {
      toast({ title: "ত্রুটি", description: e.message, variant: "destructive" });
    },
  });

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm((f) => ({ ...f, tags: [...f.tags, tagInput.trim()] }));
      setTagInput("");
    }
  };

  const addImage = () => {
    if (imageInput.trim()) {
      setForm((f) => ({ ...f, images: [...f.images, imageInput.trim()] }));
      setImageInput("");
    }
  };

  return (
    <div className="space-y-4 max-w-3xl">
      <Button variant="ghost" onClick={() => navigate("/admin/products")}>
        <ArrowLeft className="mr-2 h-4 w-4" /> প্রোডাক্ট লিস্ট
      </Button>
      <h1 className="text-2xl font-bold">{isEdit ? "প্রোডাক্ট এডিট" : "নতুন প্রোডাক্ট"}</h1>

      <Card>
        <CardHeader><CardTitle>বেসিক তথ্য</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">নাম *</label>
              <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium">SKU</label>
              <Input value={form.sku} onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium">ক্যাটাগরি</label>
              <Input value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium">ব্র্যান্ড</label>
              <Input value={form.brand} onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">বিবরণ</label>
            <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>প্রাইসিং ও স্টক</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">রেগুলার প্রাইস *</label>
              <Input type="number" value={form.regular_price} onChange={(e) => setForm((f) => ({ ...f, regular_price: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="text-sm font-medium">সেল প্রাইস</label>
              <Input type="number" value={form.sale_price ?? ""} onChange={(e) => setForm((f) => ({ ...f, sale_price: e.target.value ? Number(e.target.value) : null }))} />
            </div>
            <div>
              <label className="text-sm font-medium">কস্ট প্রাইস</label>
              <Input type="number" value={form.cost_price ?? ""} onChange={(e) => setForm((f) => ({ ...f, cost_price: e.target.value ? Number(e.target.value) : null }))} />
            </div>
            <div>
              <label className="text-sm font-medium">স্টক পরিমাণ</label>
              <Input type="number" value={form.stock_quantity} onChange={(e) => setForm((f) => ({ ...f, stock_quantity: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="text-sm font-medium">লো স্টক অ্যালার্ট</label>
              <Input type="number" value={form.low_stock_alert} onChange={(e) => setForm((f) => ({ ...f, low_stock_alert: Number(e.target.value) }))} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>স্পেসিফিকেশন</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {specs.map((s, i) => (
            <div key={i} className="flex gap-2">
              <Input placeholder="লেবেল" value={s.label} onChange={(e) => { const n = [...specs]; n[i].label = e.target.value; setSpecs(n); }} />
              <Input placeholder="মান" value={s.value} onChange={(e) => { const n = [...specs]; n[i].value = e.target.value; setSpecs(n); }} />
              <Button variant="ghost" size="icon" onClick={() => setSpecs(specs.filter((_, j) => j !== i))}><X className="h-4 w-4" /></Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => setSpecs([...specs, { label: "", value: "" }])}><Plus className="mr-1 h-4 w-4" /> যোগ করুন</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>ট্যাগ ও ইমেজ</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">ট্যাগ</label>
            <div className="flex gap-2">
              <Input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())} placeholder="ট্যাগ লিখুন" />
              <Button variant="outline" onClick={addTag}>যোগ</Button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {form.tags.map((t) => (
                <Badge key={t} variant="secondary" className="cursor-pointer" onClick={() => setForm((f) => ({ ...f, tags: f.tags.filter((x) => x !== t) }))}>
                  {t} <X className="ml-1 h-3 w-3" />
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">ইমেজ URL</label>
            <div className="flex gap-2">
              <Input value={imageInput} onChange={(e) => setImageInput(e.target.value)} placeholder="ইমেজ URL পেস্ট করুন" />
              <Button variant="outline" onClick={addImage}>যোগ</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {form.images.map((img, i) => (
                <div key={i} className="relative group">
                  <img src={img} className="w-16 h-16 object-cover rounded border" alt="" />
                  <button className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100" onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}>
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <label className="text-sm font-medium mr-2">স্ট্যাটাস</label>
                <Select value={form.status} onValueChange={(v) => setForm((f) => ({ ...f, status: v }))}>
                  <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">সক্রিয়</SelectItem>
                    <SelectItem value="inactive">নিষ্ক্রিয়</SelectItem>
                    <SelectItem value="draft">ড্রাফট</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium">ফিচার্ড</label>
                <Switch checked={form.featured} onCheckedChange={(v) => setForm((f) => ({ ...f, featured: v }))} />
              </div>
            </div>
            <Button onClick={() => mutation.mutate()} disabled={mutation.isPending || !form.name}>
              {mutation.isPending ? "সেভ হচ্ছে..." : isEdit ? "আপডেট করুন" : "প্রোডাক্ট তৈরি করুন"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
