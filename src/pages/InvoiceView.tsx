import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import CorporateTemplate from '@/components/templates/CorporateTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import { exportAsPDF, exportAsImage, printInvoice } from '@/lib/exportInvoice';
import { ArrowLeft, Download, Image, Printer, Share2, Zap } from 'lucide-react';
import { toast } from 'sonner';
import type { Database } from '@/integrations/supabase/types';
import type { InvoiceItem } from '@/lib/calculations';

type Invoice = Database['public']['Tables']['invoices']['Row'];
type InvoiceItemRow = Database['public']['Tables']['invoice_items']['Row'];
type Profile = Database['public']['Tables']['profiles']['Row'];

const InvoiceView = () => {
  const { id } = useParams<{ id: string }>();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [items, setItems] = useState<InvoiceItemRow[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const invoiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data: inv } = await supabase.from('invoices').select('*').eq('id', id).single();
      if (!inv) { setLoading(false); return; }
      setInvoice(inv);

      const [{ data: itms }, { data: prof }] = await Promise.all([
        supabase.from('invoice_items').select('*').eq('invoice_id', id),
        supabase.from('profiles').select('*').eq('user_id', inv.user_id).single(),
      ]);
      setItems(itms || []);
      setProfile(prof);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  if (!invoice || !profile) {
    return <div className="min-h-screen flex items-center justify-center"><p>Invoice not found</p></div>;
  }

  const invoiceForTemplate = {
    ...invoice,
    items: items.map(i => ({ id: i.id, item_name: i.item_name, quantity: i.quantity, price: i.price, total: i.total })) as InvoiceItem[],
  };

  const renderTemplate = () => {
    const props = { invoice: invoiceForTemplate, profile, darkMode: invoice.dark_mode };
    switch (invoice.template) {
      case 'corporate': return <CorporateTemplate {...props} />;
      case 'modern': return <ModernTemplate {...props} />;
      default: return <MinimalTemplate {...props} />;
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/invoice/${id}`;
    navigator.clipboard.writeText(url);
    toast.success('Invoice link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50 print:hidden">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild><Link to="/dashboard"><ArrowLeft className="w-4 h-4" /></Link></Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold">{invoice.invoice_number}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => invoiceRef.current && exportAsPDF(invoiceRef.current, `${invoice.invoice_number}.pdf`)}>
              <Download className="w-4 h-4 mr-1" /> PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => invoiceRef.current && exportAsImage(invoiceRef.current, `${invoice.invoice_number}.png`)}>
              <Image className="w-4 h-4 mr-1" /> PNG
            </Button>
            <Button variant="outline" size="sm" onClick={() => invoiceRef.current && printInvoice(invoiceRef.current)}>
              <Printer className="w-4 h-4 mr-1" /> Print
            </Button>
            <Button size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-1" /> Share
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div ref={invoiceRef} className="rounded-2xl overflow-hidden shadow-2xl border border-border/50">
          {renderTemplate()}
        </div>
      </main>
    </div>
  );
};

export default InvoiceView;
