
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free Invoice Templates for Google Docs & Sheets - Professional & Editable',
    description: 'Get paid faster with our free, professional invoice templates for Google Docs and Sheets. Easy to customize, calculate totals, and send to clients. Perfect for freelancers and small businesses.',
};


export default function CategoryPage() {
  const categoryName = 'Invoices';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Invoice Templates for Google Docs & Sheets</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Streamline your billing process with our professional and easy-to-use invoice templates. Designed for freelancers and small businesses, our free Google Docs and Sheets templates help you create polished invoices in minutes.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <TemplateGrid templates={categoryTemplates} />
        </main>
      </div>

       <section className="mt-16 text-left space-y-12">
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Should I use Google Docs or Google Sheets for my invoice?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            We highly recommend Google Sheets for invoices. Our Sheets templates include automatic calculations for totals, taxes, and discounts, which saves you time and prevents mathematical errors. Google Docs is a good option if you prefer a more traditional document layout and don't need automatic calculations.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I add my business logo to the invoice?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, absolutely. All of our templates are fully customizable. There is a designated spot for your logo, and you can easily change the colors and fonts to match your company's branding perfectly.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How do I send the invoice to my client?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Once you have filled out your invoice, the best practice is to download it as a PDF. In Google Docs or Sheets, go to "File" > "Download" > "PDF Document". This creates a professional, non-editable version that you can easily attach to an email and send to your client.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
