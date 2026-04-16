export interface InvoiceItem {
  id: string;
  item_name: string;
  quantity: number;
  price: number;
  total: number;
}

export const calculateItemTotal = (quantity: number, price: number): number => {
  return Math.round(quantity * price * 100) / 100;
};

export const calculateSubtotal = (items: InvoiceItem[]): number => {
  return Math.round(items.reduce((sum, item) => sum + item.total, 0) * 100) / 100;
};

export const calculateTotal = (subtotal: number, discount: number): number => {
  return Math.round((subtotal - discount) * 100) / 100;
};

export const getCurrencySymbol = (currency: string): string => {
  switch (currency) {
    case 'NGN': return '₦';
    case 'USD': return '$';
    case 'GBP': return '£';
    default: return '₦';
  }
};

export const formatCurrency = (amount: number, currency: string): string => {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const generateInvoiceNumber = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  return `SWB-${timestamp.slice(-5)}`;
};
