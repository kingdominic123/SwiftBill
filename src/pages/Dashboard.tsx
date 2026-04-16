import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/calculations';
import { Plus, FileText, Settings, LogOut, Zap } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';

type Invoice = Database['public']['Tables']['invoices']['Row'];
type Profile = Database['public']['Tables']['profiles']['Row'];

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const [{ data: inv }, { data: prof }] = await Promise.all([
        supabase.from('invoices').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10),
        supabase.from('profiles').select('*').eq('user_id', user.id).single(),
      ]);
      setInvoices(inv || []);
      setProfile(prof);
      setLoading(false);
    };
    load();
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">SwiftBill</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild><Link to="/settings"><Settings className="w-4 h-4" /></Link></Button>
            <Button variant="ghost" size="icon" onClick={handleSignOut}><LogOut className="w-4 h-4" /></Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-1">
            Welcome, {profile?.business_name || 'there'}
          </h1>
          <p className="text-muted-foreground">Welcome to SwiftBill — All your invoices in one place.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Button asChild size="lg" className="h-auto py-6 text-lg gap-3">
            <Link to="/create-invoice">
              <Plus className="w-5 h-5" /> Create Invoice
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-auto py-6 text-lg gap-3">
            <Link to="/settings">
              <Settings className="w-5 h-5" /> Business Profile
            </Link>
          </Button>
        </div>

        {/* Recent Invoices */}
        <div>
          <h2 className="text-xl font-display font-semibold mb-4">Recent Invoices</h2>
          {invoices.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground mb-4">No invoices yet. Create your first one!</p>
                <Button asChild><Link to="/create-invoice">Create Invoice</Link></Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {invoices.map(inv => (
                <Link key={inv.id} to={`/invoice/${inv.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="flex items-center justify-between py-4 px-6">
                      <div>
                        <p className="font-semibold">{inv.client_name}</p>
                        <p className="text-sm text-muted-foreground">{inv.invoice_number} · {new Date(inv.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatCurrency(inv.total, inv.currency)}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${inv.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {inv.status}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
