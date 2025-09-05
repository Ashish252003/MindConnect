import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, fetchWithAuth } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetchWithAuth("/api/bookings");
        if (!res.ok) {
          const t = await res.text();
          console.error('/api/bookings error:', t.slice(0,200));
          return;
        }
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const json = await res.json();
          setBookings(json.bookings || []);
        } else {
          const t = await res.text();
          console.error('/api/bookings returned non-json:', t.slice(0,200));
        }
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [user]);

  if (!user) return <div className="container py-12">Please sign in to view your profile.</div>;

  return (
    <main className="container py-12">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-semibold">Your info</h2>
          <p className="mt-2 text-sm">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-sm text-muted-foreground">{user.city}</p>
        </div>
        <div className="md:col-span-2 rounded-xl border bg-card p-5">
          <h2 className="font-semibold">Your bookings</h2>
          <ul className="mt-3 space-y-3">
            {bookings.map((b) => (
              <li key={b.id} className="rounded-md border p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium">{b.doctor.name}</p>
                    <p className="text-xs text-muted-foreground">{new Date(b.slotStart).toLocaleString()}</p>
                  </div>
                </div>
              </li>
            ))}
            {bookings.length === 0 && <div className="text-sm text-muted-foreground">No bookings yet.</div>}
          </ul>
        </div>
      </div>
    </main>
  );
}
