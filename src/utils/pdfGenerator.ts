import { jsPDF } from 'jspdf';
import { Order } from '../types';

export function generateInvoicePDF(order: Order) {
  // Create a new A4 sized PDF
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // Color Palette - Sleek Professional Charcoal and Emerald
  const darkCharcoal = '#1F2937';
  const primaryBrand = '#00AA5B'; // Tokopedia green hex matching
  const lightGrey = '#F3F4F6';
  const textDark = '#374151';
  const textMuted = '#6B7280';

  // Helper properties
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;

  // --- Header Panel ---
  // Brand Logo Block
  doc.setFillColor(0, 170, 91); // Tokopedia Green
  doc.rect(margin, 12, 10, 10, 'F');
  
  doc.setTextColor(primaryBrand);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('E-Commerce Toko Baju', margin + 14, 19);

  doc.setTextColor(textMuted);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Gaya Busana Terbaik & Terpercaya Indonesia', margin + 14, 23);

  // Invoice Title Right Aligned
  doc.setTextColor(darkCharcoal);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('INVOICE', pageWidth - margin - 35, 20);

  doc.setTextColor(textMuted);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`No. Pesanan: ${order.id}`, pageWidth - margin - 55, 26);

  // Horizontal separator line
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(margin, 32, pageWidth - margin, 32);

  // --- Order Metadata (2 Columns) ---
  let y = 40;
  // Col 1: Seller and Transaction details
  doc.setTextColor(darkCharcoal);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Rincian Transaksi', margin, y);

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textDark);
  doc.text(`Tanggal Pembelian: ${order.date}`, margin, y + 6);
  doc.text(`Metode Pembayaran: ${order.paymentMethod}`, margin, y + 11);
  doc.text(`Status: Lunas (Paid)`, margin, y + 16);

  // Col 2: Receiver / Delivery Details
  doc.setFont('Helvetica', 'bold');
  doc.setTextColor(darkCharcoal);
  doc.text('Tujuan Pengiriman', pageWidth / 2 + 5, y);

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textDark);
  doc.text(`Penerima: ${order.receiverName}`, pageWidth / 2 + 5, y + 6);
  doc.text(`Nomor Telepon: ${order.receiverPhone}`, pageWidth / 2 + 5, y + 11);

  // Multi-line Address Handling
  const addressLines = doc.splitTextToSize(order.receiverAddress, pageWidth / 2 - margin);
  let addrY = y + 16;
  doc.text('Alamat:', pageWidth / 2 + 5, addrY);
  addressLines.forEach((line: string) => {
    addrY += 4.5;
    doc.text(line, pageWidth / 2 + 15, addrY);
  });

  // Move Y threshold after address
  y = Math.max(y + 22, addrY + 8);

  // --- Items Table Headers ---
  doc.setFillColor(243, 244, 246); // extremely light gray
  doc.rect(margin, y, pageWidth - (margin * 2), 8, 'F');

  doc.setTextColor(darkCharcoal);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Nama Pakaian', margin + 3, y + 5.5);
  doc.text('Pilihan', margin + 75, y + 5.5);
  doc.text('Harga Satuan', margin + 110, y + 5.5);
  doc.text('Qty', margin + 140, y + 5.5);
  doc.text('Subtotal', pageWidth - margin - 25, y + 5.5);

  doc.setDrawColor(209, 213, 219);
  doc.line(margin, y + 8, pageWidth - margin, y + 8);

  // --- Table Rows ---
  let itemY = y + 8;
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textDark);

  let itemsSubtotal = 0;

  order.items.forEach((item) => {
    itemY += 8;
    const sub = item.product.price * item.quantity;
    itemsSubtotal += sub;

    // Check bounds for multi-page height safety
    if (itemY > pageHeight - 50) {
      doc.addPage();
      itemY = margin + 10;
    }

    // Name column text splitting for overflow prevention
    const nameLines = doc.splitTextToSize(item.product.name, 68);
    let nameLineY = itemY;
    nameLines.forEach((line: string, idx: number) => {
      doc.text(line, margin + 3, nameLineY);
      if (idx < nameLines.length - 1) itemY += 4;
    });

    doc.text(`${item.selectedSize} / ${item.selectedColor}`, margin + 75, itemY);
    doc.text(`Rp ${item.product.price.toLocaleString('id-ID')}`, margin + 110, itemY);
    doc.text(`${item.quantity}`, margin + 143, itemY);
    doc.text(`Rp ${sub.toLocaleString('id-ID')}`, pageWidth - margin - 25, itemY);

    // Draw bottom row divider lines
    doc.setDrawColor(243, 244, 246);
    doc.line(margin, itemY + 3, pageWidth - margin, itemY + 3);
  });

  const totalsY = itemY + 12;

  // Draw computation block right-aligned
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textMuted);

  const totalCardWidth = 85;
  const cardStart = pageWidth - margin - totalCardWidth;

  // Background card for premium look
  doc.setFillColor(250, 250, 250);
  doc.setDrawColor(229, 231, 235);
  doc.rect(cardStart, totalsY - 2, totalCardWidth, 34, 'FD');

  doc.setTextColor(textDark);
  doc.text('Subtotal Produk', cardStart + 4, totalsY + 4);
  doc.text(`Rp ${itemsSubtotal.toLocaleString('id-ID')}`, pageWidth - margin - 25, totalsY + 4);

  doc.text(`Kurir: ${order.shippingOption}`, cardStart + 4, totalsY + 10);
  doc.text(`Rp ${order.shippingCost.toLocaleString('id-ID')}`, pageWidth - margin - 25, totalsY + 10);

  // Promo/Voucher (if any)
  doc.text('Potongan Diskon', cardStart + 4, totalsY + 16);
  doc.setTextColor('#EF4444'); // red text
  doc.text('- Rp 0', pageWidth - margin - 25, totalsY + 16);

  // Line before total
  doc.setDrawColor(229, 231, 235);
  doc.line(cardStart, totalsY + 20, pageWidth - margin, totalsY + 20);

  // Total
  doc.setTextColor(darkCharcoal);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Total Belanja', cardStart + 4, totalsY + 26);
  doc.setTextColor(primaryBrand);
  doc.text(`Rp ${order.totalAmount.toLocaleString('id-ID')}`, pageWidth - margin - 27, totalsY + 26);

  // --- Terms & Greeting Box ---
  const footerY = totalsY + 42;
  doc.setDrawColor(0, 170, 91);
  doc.setLineWidth(1);
  // vertical accent bar
  doc.line(margin, footerY, margin, footerY + 15);

  doc.setTextColor(darkCharcoal);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Terima Kasih Telah Berbelanja!', margin + 4, footerY + 3);

  doc.setTextColor(textMuted);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Simpan invoice digital ini sebagai bukti pembelian sah.', margin + 4, footerY + 8);
  doc.text('Komplain barang wajib menyertakan video unboxing lengkap tanpa jeda.', margin + 4, footerY + 12);

  // Interactive download execute
  doc.save(`Invoice_TokoBaju_${order.id}.pdf`);
}
