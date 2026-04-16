import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import CorporateTemplate from '@/components/templates/CorporateTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import { toast } from 'sonner';
import { ArrowLeft, Check } from 'lucide-react';

const templates = [
  { id: 'minimal', name: 'Minimal Clean', desc: 'Stripe-like simplicity' },
  { id: 'corporate', name: 'Corporate Pro', desc: 'Structured & formal' },
  { id: 'modern', name: 'Modern Stylish', desc: 'Bold & creative' },
];

const PreviewTemplates = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selected, setSelected] = useState('minimal');
  const [darkMode, setDarkMode] = useState(false);
  const [saving, setSaving] = useState(false);

  const { invoiceData, profile } = location.state || {};

  if (!invoiceData || !profile) {
    navigate('/create-invoice');
    return null;
  }

  const invoiceForTemplate = { ...invoiceData, created_at: new Date().toISOString() };

  const renderTemplate = (templateId: string) => {
    const props = { invoice: invoiceForTemplate, profile, darkMode };
    switch (templateId) {
      case 'minimal': return <MinimalTemplate {...props} />;
      case 'corporate': return <CorporateTemplate {...props} />;
      case 'modern': return <ModernTemplate {...props} />;
      default: return <MinimalTemplate {...props} />;
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const { data: inv, error: invError } = await supabase.from('invoices').insert({
        user_id: user.id,
        invoice_number: invoiceData.invoice_number,
        client_name: invoiceData.client_name,
        client_email: invoiceData.client_email,
        client_phone: invoiceData.client_phone,
        currency: invoiceData.currency,
        subtotal: invoiceData.subtotal,
        discount: invoiceData.discount,
        total: invoiceData.total,
        notes: invoiceData.notes,
        due_date: invoiceData.due_date,
        template: selected,
        dark_mode: darkMode,
        status: 'sent',
      }).select().single();

      if (invError) throw invError;

      const itemsToInsert = invoiceData.items.map((item: any) => ({
        invoice_id: inv.id,
        item_name: item.item_name,
        quantity: item.quantity,
        price: item.price,
        total: item.total,
      }));

      const { error: itemsError } = await supabase.from('invoice_items').insert(itemsToInsert);
      if (itemsError) throw itemsError;

      toast.success('Invoice created!');
      navigate(`/invoice/${inv.id}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to save invoice');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft className="w-4 h-4" /></Button>
            <span className="font-display font-bold text-lg">Choose Template</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch id="dark" checked={darkMode} onCheckedChange={setDarkMode} />
              <Label htmlFor="dark" className="text-sm">Dark</Label>
            </div>
            <Button onClick={handleSave} disabled={saving}>
              <Check className="w-4 h-4 mr-1" /> {saving ? 'Saving...' : 'Save Invoice'}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Template Selector */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {templates.map(t => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`flex-shrink-0 px-5 py-3 rounded-xl border-2 transition-all text-left ${
                selected === t.id
                  ? 'border-primary bg-accent shadow-md'
                  : 'border-border hover:border-primary/30'
              }`}
            >
              <p className="font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.desc}</p>
            </button>
          ))}
        </div>

        {/* Preview */}
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/50">
          {renderTemplate(selected)}
        </div>
      </main>
    </div>
  );
};

export default PreviewTemplates;
