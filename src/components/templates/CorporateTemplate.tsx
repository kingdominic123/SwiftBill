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

const CorporateTemplate = ({ invoice, profile, darkMode = false }: TemplateProps) => {
  const bg = darkMode ? '#0f172a' : '#ffffff';
  const fg = darkMode ? '#e2e8f0' : '#0f172a';
  const muted = darkMode ? '#94a3b8' : '#64748b';
  const border = darkMode ? '#334155' : '#e2e8f0';
  const headerBg = darkMode ? '#1e293b' : '#f1f5f9';
  const accent = darkMode ? '#38bdf8' : '#0369a1';

  return (
    <div style={{ background: bg, color: fg, fontFamily: "'Inter', sans-serif", maxWidth: '800px', margin: '0 auto' }}>
      {/* Header Band */}
      <div style={{ background: accent, padding: '32px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {profile.logo_url ? (
            <img src={profile.logo_url} alt={profile.business_name} style={{ height: '40px' }} />
          ) : (
            <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: 'rgba(255,255,255,0.2)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 700 }}>
              {profile.business_name.charAt(0)}
            </div>
          )}
          <h1 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, margin: 0, fontFamily: "'Poppins', sans-serif" }}>{profile.business_name}</h1>
        </div>
        <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '3px' }}>Invoice</h2>
      </div>

      <div style={{ padding: '40px 48px' }}>
        {/* Info Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '36px', padding: '24px', background: headerBg, borderRadius: '8px' }}>
          <div>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted, marginBottom: '8px', fontWeight: 600 }}>From</p>
            <p style={{ fontWeight: 600, margin: '0 0 4px 0' }}>{profile.business_name}</p>
            <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{profile.email}</p>
            <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{profile.phone}</p>
            <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{profile.address}</p>
          </div>
          <div>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted, marginBottom: '8px', fontWeight: 600 }}>Bill To</p>
            <p style={{ fontWeight: 600, margin: '0 0 4px 0' }}>{invoice.client_name}</p>
            {invoice.client_email && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{invoice.client_email}</p>}
            {invoice.client_phone && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{invoice.client_phone}</p>}
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted, marginBottom: '8px', fontWeight: 600 }}>Details</p>
            <p style={{ fontWeight: 600, margin: '0 0 4px 0' }}>{invoice.invoice_number}</p>
            <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>Date: {invoice.created_at ? new Date(invoice.created_at).toLocaleDateString() : new Date().toLocaleDateString()}</p>
            {invoice.due_date && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>Due: {new Date(invoice.due_date).toLocaleDateString()}</p>}
          </div>
        </div>

        {/* Items Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '32px' }}>
          <thead>
            <tr style={{ background: headerBg }}>
              <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', color: muted, borderBottom: `2px solid ${border}` }}>Item</th>
              <th style={{ textAlign: 'center', padding: '12px 16px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', color: muted, borderBottom: `2px solid ${border}` }}>Qty</th>
              <th style={{ textAlign: 'right', padding: '12px 16px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', color: muted, borderBottom: `2px solid ${border}` }}>Rate</th>
              <th style={{ textAlign: 'right', padding: '12px 16px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', color: muted, borderBottom: `2px solid ${border}` }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${border}` }}>
                <td style={{ padding: '14px 16px', fontSize: '14px' }}>{item.item_name}</td>
                <td style={{ textAlign: 'center', padding: '14px 16px', fontSize: '14px' }}>{item.quantity}</td>
                <td style={{ textAlign: 'right', padding: '14px 16px', fontSize: '14px' }}>{formatCurrency(item.price, invoice.currency)}</td>
                <td style={{ textAlign: 'right', padding: '14px 16px', fontSize: '14px', fontWeight: 600 }}>{formatCurrency(item.total, invoice.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '280px', background: headerBg, borderRadius: '8px', padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '14px' }}>
              <span style={{ color: muted }}>Subtotal</span>
              <span>{formatCurrency(invoice.subtotal, invoice.currency)}</span>
            </div>
            {invoice.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '14px' }}>
                <span style={{ color: muted }}>Discount</span>
                <span>-{formatCurrency(invoice.discount, invoice.currency)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: `2px solid ${accent}`, marginTop: '8px', fontSize: '20px', fontWeight: 700 }}>
              <span>Total Due</span>
              <span style={{ color: accent }}>{formatCurrency(invoice.total, invoice.currency)}</span>
            </div>
          </div>
        </div>

        {invoice.notes && (
          <div style={{ marginTop: '32px', padding: '16px 20px', borderLeft: `4px solid ${accent}`, background: headerBg, borderRadius: '0 8px 8px 0' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', color: muted, marginBottom: '6px' }}>Notes</p>
            <p style={{ fontSize: '13px', color: muted, margin: 0 }}>{invoice.notes}</p>
          </div>
        )}

        <div style={{ marginTop: '48px', textAlign: 'center', color: muted, fontSize: '13px', borderTop: `1px solid ${border}`, paddingTop: '24px' }}>
          Thank you for your business | @swiftbill
        </div>
      </div>
    </div>
  );
};

export default CorporateTemplate;
