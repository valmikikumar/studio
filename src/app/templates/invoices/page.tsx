
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Invoice Templates for Google Docs & Sheets - Professional & Editable',
    description: 'Get paid faster with our free, professional invoice templates for Google Docs and Sheets. Easy to customize, calculate totals, and send to clients. Perfect for freelancers and small businesses.',
};


export default async function CategoryPage() {
  const categoryName = 'Invoices';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Should I use Google Docs or Google Sheets for my invoice?",
      answer: "We highly recommend Google Sheets for invoices. Our Sheets templates include automatic calculations for totals, taxes, and discounts, which saves you time and prevents mathematical errors. Google Docs is a good option if you prefer a more traditional document layout and don't need automatic calculations."
    },
    {
      question: "Can I add my business logo to the invoice?",
      answer: "Yes, absolutely. All of our templates are fully customizable. There is a designated spot for your logo, and you can easily change the colors and fonts to match your company's branding perfectly."
    },
    {
      question: "How do I send the invoice to my client?",
      answer: "Once you have filled out your invoice, the best practice is to download it as a PDF. In Google Docs or Sheets, go to \"File\" > \"Download\" > \"PDF Document\". This creates a professional, non-editable version that you can easily attach to an email and send to your client."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Invoice Templates for Google Docs & Sheets"
        pageDescription="Streamline your billing process with our professional and easy-to-use invoice templates. Designed for freelancers and small businesses, our free Google Docs and Sheets templates help you create polished invoices in minutes."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Professional Invoicing, Simplified</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              For any freelancer or small business, professional invoicing is critical not only for getting paid on time but also for maintaining a professional image. A clear, well-organized invoice builds trust with your clients and simplifies your bookkeeping. It details the work you've done, lists the costs, and provides clear payment terms, preventing confusion and disputes down the line.
            </p>
            <p>
              Creating invoices from scratch for every client can be tedious and prone to errors. Our free invoice templates for Google Docs and Google Sheets are designed to make this process effortless. Choose from a variety of clean, modern, and classic designs. Our Google Sheets templates come with built-in formulas that automatically calculate totals, taxes, and discounts, saving you time and ensuring accuracy. Present your business professionally and make getting paid the easiest part of your job.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
