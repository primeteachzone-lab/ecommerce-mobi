import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

export default function AdminSettings() {
  const { user } = useAuth();

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold">সেটিংস</h1>

      <Card>
        <CardHeader><CardTitle>অ্যাকাউন্ট তথ্য</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><strong>ইমেইল:</strong> {user?.email}</p>
          <p><strong>ইউজার আইডি:</strong> {user?.id}</p>
          <p><strong>লগইন তারিখ:</strong> {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString("bn-BD") : "—"}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>স্টোর সেটিংস</CardTitle></CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <p>ভবিষ্যতে এখানে স্টোর কনফিগারেশন, পেমেন্ট গেটওয়ে, ডেলিভারি চার্জ সেটআপ ইত্যাদি যোগ হবে।</p>
        </CardContent>
      </Card>
    </div>
  );
}
