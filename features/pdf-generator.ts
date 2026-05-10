'use client';

import jsPDF from 'jspdf';
import { supabase } from '@/lib/supabase';

interface InvoiceData {
    invoiceNumber: string;
    date: string;
    dueDate: string;
    billerName: string;
    billerAddress: string;
    clientName: string;
    clientAddress: string;
    items: Array<{ description: string; quantity: number; price: number }>;
    logo?: string; // Base64 or URL
}

export async function generateInvoicePDF(data: InvoiceData): Promise<Blob> {
    const doc = new jsPDF();

    // Add Logo if exists (simple placeholder logic for now)
    if (data.logo) {
        try {
            // In a real app we'd need to handle CORS or convert to base64 properly
            // For sandbox, we might just use text or assume base64 is passed
        } catch (e) {
            console.error("Failed to add logo", e);
        }
    }

    // Header
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text('INVOICE', 160, 20);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Invoice #: ${data.invoiceNumber}`, 160, 30);
    doc.text(`Date: ${data.date}`, 160, 35);
    doc.text(`Due Date: ${data.dueDate}`, 160, 40);

    // Bill From
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(data.billerName, 20, 30);
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const billerLines = doc.splitTextToSize(data.billerAddress, 60);
    doc.text(billerLines, 20, 36);

    // Bill To
    doc.text('Bill To:', 20, 60);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(data.clientName, 20, 66);
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const clientLines = doc.splitTextToSize(data.clientAddress, 60);
    doc.text(clientLines, 20, 72);

    // Items Table Header
    const startY = 90;
    doc.setFillColor(240, 240, 240);
    doc.rect(20, startY, 170, 10, 'F');
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text('Description', 25, startY + 7);
    doc.text('Qty', 120, startY + 7);
    doc.text('Price', 140, startY + 7);
    doc.text('Total', 170, startY + 7);

    // Items Rows
    let y = startY + 18;
    let total = 0;

    data.items.forEach((item) => {
        const itemTotal = item.quantity * item.price;
        total += itemTotal;

        doc.text(item.description, 25, y);
        doc.text(item.quantity.toString(), 120, y);
        doc.text(`$${item.price.toFixed(2)}`, 140, y);
        doc.text(`$${itemTotal.toFixed(2)}`, 170, y);

        y += 10;
    });

    // Total
    doc.line(20, y, 190, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Total: $${total.toFixed(2)}`, 140, y);

    return doc.output('blob');
}

export async function uploadInvoiceToSupabase(pdfBlob: Blob, invoiceNumber: string) {
    const fileName = `invoices/INV-${invoiceNumber}-${Date.now()}.pdf`;

    const { data, error } = await supabase.storage
        .from('documents') // Assuming a bucket named 'documents'
        .upload(fileName, pdfBlob, {
            contentType: 'application/pdf',
            upsert: true
        });

    if (error) {
        console.error('Error uploading invoice:', error);
        throw error;
    }

    return data?.path;
}
