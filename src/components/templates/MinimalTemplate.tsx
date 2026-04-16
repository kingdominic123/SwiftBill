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

const MinimalTemplate = ({ invoice, profile, darkMode = false }: TemplateProps) => {
  const bg = darkMode ? '#1a1a2e' : '#ffffff';
  const fg = darkMode ? '#e2e8f0' : '#1a202c';
  const muted = darkMode ? '#94a3b8' : '#718096';
  const border = darkMode ? '#2d3748' : '#e2e8f0';
  const accent = darkMode ? '#818cf8' : '#6366f1';

  return (
    <div style={{ background: bg, color: fg, padding: '48px', fontFamily: "'Inter', sans-serif", maxWidth: '800px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '48px' }}>
        <div>
          {profile.logo_url ? (
            <img src={profile.logo_url} alt={profile.business_name} style={{ height: '48px', marginBottom: '8px' }} />
          ) : (
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
              {profile.business_name.charAt(0)}
            </div>
          )}
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px 0', fontFamily: "'Poppins', sans-serif" }}>{profile.business_name}</h1>
          <p style={{ color: muted, fontSize: '13px', margin: 0 }}>{profile.phone}</p>
          <p style={{ color: muted, fontSize: '13px', margin: 0 }}>{profile.address}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 300, color: muted, margin: '0 0 8px 0', letterSpacing: '2px', textTransform: 'uppercase' }}>Invoice</h2>
          <p style={{ fontSize: '14px', margin: '2px 0', fontWeight: 600 }}>{invoice.invoice_number}</p>
          <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{invoice.created_at ? new Date(invoice.created_at).toLocaleDateString() : new Date().toLocaleDateString()}</p>
          {invoice.due_date && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>Due: {new Date(invoice.due_date).toLocaleDateString()}</p>}
        </div>
      </div>

      {/* Bill To */}
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted, marginBottom: '8px' }}>Bill To</p>
        <p style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>{invoice.client_name}</p>
        {invoice.client_email && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{invoice.client_email}</p>}
        {invoice.client_phone && <p style={{ fontSize: '13px', color: muted, margin: '2px 0' }}>{invoice.client_phone}</p>}
      </div>

      {/* Items */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '32px' }}>
        <thead>
          <tr style={{ borderBottom: `2px solid ${border}` }}>
            <th style={{ textAlign: 'left', padding: '12px 0', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted }}>Description</th>
            <th style={{ textAlign: 'center', padding: '12px 0', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted }}>Qty</th>
            <th style={{ textAlign: 'right', padding: '12px 0', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted }}>Price</th>
            <th style={{ textAlign: 'right', padding: '12px 0', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, i) => (
            <tr key={i} style={{ borderBottom: `1px solid ${border}` }}>
              <td style={{ padding: '14px 0', fontSize: '14px' }}>{item.item_name}</td>
              <td style={{ textAlign: 'center', padding: '14px 0', fontSize: '14px' }}>{item.quantity}</td>
              <td style={{ textAlign: 'right', padding: '14px 0', fontSize: '14px' }}>{formatCurrency(item.price, invoice.currency)}</td>
              <td style={{ textAlign: 'right', padding: '14px 0', fontSize: '14px', fontWeight: 500 }}>{formatCurrency(item.total, invoice.currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: '250px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '14px' }}>
            <span style={{ color: muted }}>Subtotal</span>
            <span>{formatCurrency(invoice.subtotal, invoice.currency)}</span>
          </div>
          {invoice.discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '14px' }}>
              <span style={{ color: muted }}>Discount</span>
              <span>-{formatCurrency(invoice.discount, invoice.currency)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: `2px solid ${accent}`, fontSize: '20px', fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: accent }}>{formatCurrency(invoice.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes & Footer */}
      {invoice.notes && (
        <div style={{ marginTop: '40px', padding: '16px', borderRadius: '8px', background: darkMode ? '#2d3748' : '#f7fafc' }}>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: muted, marginBottom: '8px' }}>Notes</p>
          <p style={{ fontSize: '13px', color: muted, margin: 0 }}>{invoice.notes}</p>
        </div>
      )}

      <div style={{ marginTop: '48px', textAlign: 'center', color: muted, fontSize: '13px' }}>
        Thank you for your business | @swiftbill
      </div>
    </div>
  );
};

export default MinimalTemplate;
