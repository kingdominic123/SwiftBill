import { formatCurrency } from '@/lib/calculations';
import type { InvoiceItem } from '@/lib/calculations';

interface TemplateProps {
  invoice: {
    invoice_number: string;
    client_name: string;
    client_email?: string | null;
    client_phone?: string | null;
    currency: string;
    subtotal: number;
    discount: number;
    total: number;
    notes?: string | null;
    due_date?: string | null;
    created_at?: string;
    items: InvoiceItem[];
  };
  profile: {
    business_name: string;
    email: string;
    phone: string;
    address: string;
    logo_url?: string | null;
  };
  darkMode?: boolean;
}

const ModernTemplate = ({ invoice, profile, darkMode = false }: TemplateProps) => {
  const bg = darkMode ? '#0c0a1a' : '#fafafa';
  const cardBg = darkMode ? '#1a1730' : '#ffffff';
  const fg = darkMode ? '#e2e8f0' : '#1a1a2e';
  const muted = darkMode ? '#a0aec0' : '#6b7280';
  const border = darkMode ? '#2d2b4a' : '#e5e7eb';
  const gradStart = darkMode ? '#7c3aed' : '#8b5cf6';
  const gradEnd = darkMode ? '#ec4899' : '#ec4899';

  return (
    <div style={{ background: bg, fontFamily: "'Inter', sans-serif", maxWidth: '800px', margin: '0 auto' }}>
      {/* Gradient Header */}
      <div style={{ background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`, padding: '40px 48px', borderRadius: '0 0 24px 24px', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            {profile.logo_url ? (
              <img src={profile.logo_url} alt={profile.business_name} style={{ height: '44px', marginBottom: '12px' }} />
            ) : (
              <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 800, marginBottom: '12px' }}>
                {profile.business_name.charAt(0)}
              </div>
            )}
            <h1 style={{ fontSize: '26px', fontWeight: 800, margin: '0 0 4px 0', fontFamily: "'Poppins', sans-serif" }}>{profile.business_name}</h1>
            <p style={{ fontSize: '13px', opacity: 0.8, margin: '2px 0' }}>{profile.email} · {profile.phone}</p>
            <p style={{ fontSize: '13px', opacity: 0.8, margin: '2px 0' }}>{profile.address}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '14px', opacity: 0.7, marginBottom: '4px' }}>INVOICE</p>
            <p style={{ fontSize: '28px', fontWeight: 800, margin: 0, fontFamily: "'Poppins', sans-serif" }}>{invoice.invoice_number}</p>
            <p style={{ fontSize: '13px', opacity: 0.8, marginTop: '8px' }}>{invoice.created_at ? new Date(invoice.created_at).toLocaleDateString() : new Date().toLocaleDateString()}</p>
            {invoice.due_date && <p style={{ fontSize: '13px', opacity: 0.8 }}>Due: {new Date(invoice.due_date).toLocaleDateString()}</p>}
          </div>
        </div>
      </div>

      <div style={{ padding: '32px 48px', color: fg }}>
        {/* Client Card */}
        <div style={{ background: cardBg, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${border}` }}>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: muted, marginBottom: '10px', fontWeight: 600 }}>Billed To</p>
          <p style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 4px 0', fontFamily: "'Poppins', sans-serif" }}>{invoice.client_name}</p>
          {invoice.client_email && <p style={{ fontSize: '14px', color: muted, margin: '2px 0' }}>{invoice.client_email}</p>}
          {invoice.client_phone && <p style={{ fontSize: '14px', color: muted, margin: '2px 0' }}>{invoice.client_phone}</p>}
        </div>

        {/* Items */}
        <div style={{ background: cardBg, borderRadius: '16px', padding: '24px', marginBottom: '24px', border: `1px solid ${border}` }}>
          {invoice.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: i < invoice.items.length - 1 ? `1px solid ${border}` : 'none' }}>
              <div>
                <p style={{ fontWeight: 600, margin: '0 0 4px 0', fontSize: '15px' }}>{item.item_name}</p>
                <p style={{ color: muted, fontSize: '13px', margin: 0 }}>{item.quantity} × {formatCurrency(item.price, invoice.currency)}</p>
              </div>
              <p style={{ fontWeight: 700, fontSize: '16px', margin: 0 }}>{formatCurrency(item.total, invoice.currency)}</p>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div style={{ background: cardBg, borderRadius: '16px', padding: '24px', border: `1px solid ${border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '15px' }}>
            <span style={{ color: muted }}>Subtotal</span>
            <span>{formatCurrency(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '15px' }}>
              <span style={{ color: muted }}>Discount</span>
              <span>-{formatCurrency(invoice.discount, invoice.currency)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', marginTop: '8px', borderTop: `2px solid ${border}` }}>
            <span style={{ fontSize: '20px', fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>Total</span>
            <span style={{ fontSize: '24px', fontWeight: 800, background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {formatCurrency(invoice.total, invoice.currency)}
            </span>
          </div>
        </div>

        {invoice.notes && (
          <div style={{ marginTop: '24px', padding: '20px 24px', borderRadius: '16px', background: `linear-gradient(135deg, ${gradStart}15, ${gradEnd}15)`, border: `1px solid ${gradStart}30` }}>
            <p style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: gradStart, marginBottom: '8px' }}>Notes</p>
            <p style={{ fontSize: '14px', color: muted, margin: 0, lineHeight: 1.6 }}>{invoice.notes}</p>
          </div>
        )}

        <div style={{ marginTop: '40px', textAlign: 'center', color: muted, fontSize: '14px' }}>
          ✨ Thank you for your business | @swiftbill ✨
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
