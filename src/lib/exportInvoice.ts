import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportAsImage = async (element: HTMLElement, fileName: string = 'invoice.png') => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
  });
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  link.click();
};

export const exportAsPDF = async (element: HTMLElement, fileName: string = 'invoice.pdf') => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
  });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(fileName);
};

export const printInvoice = (element: HTMLElement) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;
  printWindow.document.write(`
    <html><head><title>Print Invoice</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>body{margin:0;padding:20px;font-family:'Inter',sans-serif;}*{box-sizing:border-box;}</style>
    </head><body>${element.innerHTML}</body></html>
  `);
  printWindow.document.close();
  printWindow.onload = () => { printWindow.print(); printWindow.close(); };
};
