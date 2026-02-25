import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  Loader2, Save, Image, Phone, Globe, Layout, Upload, Video, Type, X,
} from "lucide-react";

interface HeroBanner {
  title: string; subtitle: string; cta_text: string; cta_link: string;
  banner_image_url: string; banner_video_url: string; badge_text: string; enabled: boolean;
}
interface ContactInfo {
  phone: string; whatsapp: string; email: string; address: string;
  facebook_url: string; instagram_url: string;
}
interface HomepageSections {
  show_categories: boolean; show_featured: boolean; show_flash_sale: boolean;
  show_why_choose: boolean; show_testimonials: boolean; show_newsletter: boolean;
}

export default function HomepageManager() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [hero, setHero] = useState<HeroBanner>({
    title: "", subtitle: "", cta_text: "", cta_link: "#products",
    banner_image_url: "", banner_video_url: "", badge_text: "", enabled: true,
  });
  const [contact, setContact] = useState<ContactInfo>({
    phone: "", whatsapp: "", email: "", address: "", facebook_url: "", instagram_url: "",
  });
  const [sections, setSections] = useState<HomepageSections>({
    show_categories: true, show_featured: true, show_flash_sale: true,
    show_why_choose: true, show_testimonials: true, show_newsletter: true,
  });

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("store_settings" as any).select("key, value");
      if (data) {
        (data as any[]).forEach((row) => {
          if (row.key === "hero_banner") setHero((p) => ({ ...p, ...row.value }));
          if (row.key === "contact_info") setContact((p) => ({ ...p, ...row.value }));
          if (row.key === "homepage_sections") setSections((p) => ({ ...p, ...row.value }));
        });
      }
      setLoading(false);
    };
    fetch();
  }, []);

  const saveSetting = async (key: string, value: any) => {
    setSaving(key);
    try {
      // Try update first
      const { error: updateErr } = await supabase
        .from("store_settings" as any)
        .update({ value, updated_at: new Date().toISOString() })
        .eq("key", key);

      if (updateErr) {
        // If no row exists, insert
        const { error: insertErr } = await supabase
          .from("store_settings" as any)
          .insert({ key, value });
        if (insertErr) throw insertErr;
      }

      toast({ title: "✅ সেভ হয়েছে!" });
    } catch (e: any) {
      toast({ title: "সেভ ব্যর্থ", description: e.message, variant: "destructive" });
    } finally {
      setSaving(null);
    }
  };

  const uploadFile = async (file: File, folder: string): Promise<string> => {
    const ext = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}.${ext}`;

    const { error } = await supabase.storage
      .from("site-assets")
      .upload(fileName, file, { upsert: true });

    if (error) throw error;

    const { data } = supabase.storage.from("site-assets").getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file, type === "image" ? "banners" : "videos");
      if (type === "image") {
        setHero((p) => ({ ...p, banner_image_url: url }));
      } else {
        setHero((p) => ({ ...p, banner_video_url: url }));
      }
      toast({ title: "✅ আপলোড সফল!" });
    } catch (e: any) {
      toast({ title: "আপলোড ব্যর্থ", description: e.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">🏠 হোমপেজ ম্যানেজার</h1>
        <p className="text-sm text-muted-foreground mt-1">হোমপেজের ব্যানার, কন্টাক্ট ইনফো এবং সেকশনগুলো কন্ট্রোল করুন</p>
      </div>

      {/* Hero Banner Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Image className="h-4 w-4" /> হিরো ব্যানার</CardTitle>
          <CardDescription>হোমপেজের প্রধান ব্যানার ইমেজ, টেক্সট এবং বাটন পরিবর্তন করুন</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <p className="font-medium text-sm">ব্যানার অন/অফ</p>
              <p className="text-xs text-muted-foreground">ব্যানার দেখানো বা লুকানো</p>
            </div>
            <Switch checked={hero.enabled} onCheckedChange={(v) => setHero((p) => ({ ...p, enabled: v }))} />
          </div>

          <Separator />

          {/* Banner Image Upload */}
          <div className="space-y-3">
            <Label className="flex items-center gap-1.5"><Upload className="h-3.5 w-3.5" /> ব্যানার ইমেজ</Label>
            {hero.banner_image_url && (
              <div className="relative">
                <img src={hero.banner_image_url} alt="Banner" className="w-full h-40 object-cover rounded-lg border" />
                <button
                  onClick={() => setHero((p) => ({ ...p, banner_image_url: "" }))}
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "image")}
              disabled={uploading}
            />
            <p className="text-xs text-muted-foreground">অথবা সরাসরি URL দিন:</p>
            <Input
              value={hero.banner_image_url}
              onChange={(e) => setHero((p) => ({ ...p, banner_image_url: e.target.value }))}
              placeholder="https://example.com/banner.jpg"
            />
          </div>

          {/* Banner Video Upload */}
          <div className="space-y-3">
            <Label className="flex items-center gap-1.5"><Video className="h-3.5 w-3.5" /> ব্যানার ভিডিও (ঐচ্ছিক)</Label>
            {hero.banner_video_url && (
              <div className="relative">
                <video src={hero.banner_video_url} className="w-full h-40 object-cover rounded-lg border" muted />
                <button
                  onClick={() => setHero((p) => ({ ...p, banner_video_url: "" }))}
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <Input
              type="file"
              accept="video/*"
              onChange={(e) => handleImageUpload(e, "video")}
              disabled={uploading}
            />
            <Input
              value={hero.banner_video_url}
              onChange={(e) => setHero((p) => ({ ...p, banner_video_url: e.target.value }))}
              placeholder="https://example.com/video.mp4"
            />
          </div>

          <Separator />

          {/* Text Content */}
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><Type className="h-3.5 w-3.5" /> ব্যাজ টেক্সট</Label>
              <Input value={hero.badge_text} onChange={(e) => setHero((p) => ({ ...p, badge_text: e.target.value }))} placeholder="✦ PREMIUM COLLECTION ✦" />
            </div>
            <div className="space-y-2">
              <Label>টাইটেল (প্রধান শিরোনাম)</Label>
              <Textarea value={hero.title} onChange={(e) => setHero((p) => ({ ...p, title: e.target.value }))} placeholder="প্রিমিয়াম গ্যাজেট কালেকশন" rows={2} />
            </div>
            <div className="space-y-2">
              <Label>সাবটাইটেল</Label>
              <Textarea value={hero.subtitle} onChange={(e) => setHero((p) => ({ ...p, subtitle: e.target.value }))} placeholder="বাংলাদেশের সবচেয়ে বিশ্বস্ত..." rows={2} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>CTA বাটন টেক্সট</Label>
              <Input value={hero.cta_text} onChange={(e) => setHero((p) => ({ ...p, cta_text: e.target.value }))} placeholder="শপিং শুরু করুন" />
            </div>
            <div className="space-y-2">
              <Label>CTA লিংক</Label>
              <Input value={hero.cta_link} onChange={(e) => setHero((p) => ({ ...p, cta_link: e.target.value }))} placeholder="#products" />
            </div>
          </div>

          <Button size="sm" className="gap-1.5" onClick={() => saveSetting("hero_banner", hero)} disabled={saving === "hero_banner"}>
            {saving === "hero_banner" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} ব্যানার সেভ করুন
          </Button>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Phone className="h-4 w-4" /> কন্টাক্ট ইনফো</CardTitle>
          <CardDescription>ফোন, WhatsApp, ইমেইল ও সোশ্যাল মিডিয়া লিংক পরিবর্তন করুন — হেডার, ফুটার ও WhatsApp বাটনে ব্যবহৃত হবে</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>ফোন নম্বর</Label>
              <Input value={contact.phone} onChange={(e) => setContact((p) => ({ ...p, phone: e.target.value }))} placeholder="+8801XXXXXXXXX" />
              <p className="text-xs text-muted-foreground">কল বাটনে ব্যবহৃত হবে</p>
            </div>
            <div className="space-y-2">
              <Label>WhatsApp নম্বর</Label>
              <Input value={contact.whatsapp} onChange={(e) => setContact((p) => ({ ...p, whatsapp: e.target.value }))} placeholder="8801XXXXXXXXX" />
              <p className="text-xs text-muted-foreground">দেশের কোড সহ, + ছাড়া</p>
            </div>
            <div className="space-y-2">
              <Label>ইমেইল</Label>
              <Input value={contact.email} onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))} placeholder="info@gadgetgram.com" />
            </div>
            <div className="space-y-2">
              <Label>ঠিকানা</Label>
              <Input value={contact.address} onChange={(e) => setContact((p) => ({ ...p, address: e.target.value }))} placeholder="ঢাকা, বাংলাদেশ" />
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> Facebook পেজ URL</Label>
              <Input value={contact.facebook_url} onChange={(e) => setContact((p) => ({ ...p, facebook_url: e.target.value }))} placeholder="https://facebook.com/gadgetgram" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> Instagram URL</Label>
              <Input value={contact.instagram_url} onChange={(e) => setContact((p) => ({ ...p, instagram_url: e.target.value }))} placeholder="https://instagram.com/gadgetgram" />
            </div>
          </div>

          <Button size="sm" className="gap-1.5" onClick={() => saveSetting("contact_info", contact)} disabled={saving === "contact_info"}>
            {saving === "contact_info" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} কন্টাক্ট সেভ করুন
          </Button>
        </CardContent>
      </Card>

      {/* Homepage Sections Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Layout className="h-4 w-4" /> হোমপেজ সেকশন</CardTitle>
          <CardDescription>হোমপেজে কোন সেকশনগুলো দেখাবে তা কন্ট্রোল করুন</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { key: "show_categories" as const, label: "ক্যাটাগরি সেকশন", desc: "স্মার্ট ওয়াচ, ইয়ারফোন ইত্যাদি ক্যাটাগরি" },
            { key: "show_featured" as const, label: "ফিচার্ড প্রোডাক্ট", desc: "হোমপেজে প্রদর্শিত প্রোডাক্ট" },
            { key: "show_flash_sale" as const, label: "ফ্ল্যাশ সেল", desc: "টাইম-বাউন্ড ডিসকাউন্ট অফার" },
            { key: "show_why_choose" as const, label: "কেন আমাদের বেছে নেবেন", desc: "ট্রাস্ট ফিচার সেকশন" },
            { key: "show_testimonials" as const, label: "কাস্টমার রিভিউ", desc: "কাস্টমারদের মন্তব্য" },
            { key: "show_newsletter" as const, label: "নিউজলেটার", desc: "ইমেইল সাবস্ক্রিপশন ফর্ম" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <p className="font-medium text-sm">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <Switch checked={sections[key]} onCheckedChange={(v) => setSections((p) => ({ ...p, [key]: v }))} />
            </div>
          ))}

          <Button size="sm" className="gap-1.5 mt-2" onClick={() => saveSetting("homepage_sections", sections)} disabled={saving === "homepage_sections"}>
            {saving === "homepage_sections" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} সেকশন সেভ করুন
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
