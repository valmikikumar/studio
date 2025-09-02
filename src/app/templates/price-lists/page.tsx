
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
    title: 'Free Price List Templates for Google Sheets & Docs',
    description: 'Present your products and services clearly with our free price list templates for Google Sheets and Docs. Easy to customize and print. Perfect for small businesses, consultants, and service providers.',
};


export default function CategoryPage() {
  const categoryName = 'Price Lists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Price List Templates for Google Sheets & Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Create clear and professional price lists for your products or services. Our free, customizable templates for Google Sheets and Docs make it easy to showcase your offerings and pricing to your customers.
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
          <h2 className="text-3xl font-bold mb-4">Clarity and Transparency in Your Pricing</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A clear and easy-to-understand price list is essential for any business. It provides transparency for your customers, helping them make informed purchasing decisions without confusion. Whether you're a photographer, a consultant, a cafe owner, or an e-commerce business, a professional price list builds trust and can be a powerful sales tool. It organizes your offerings neatly, making it simple for clients to see the value you provide at a glance.
            </p>
            <p>
              Our free price list templates for Google Sheets and Google Docs offer a simple and effective way to create polished pricing documents. Google Sheets is ideal for creating structured lists with easy-to-update prices, while Google Docs offers more flexibility for descriptive, brochure-style price lists. Each template is fully customizable, allowing you to add your logo, match your brand colors, and clearly detail your products or services.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Which format is better: Google Sheets or Google Docs?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Google Sheets is generally better for creating structured, table-based price lists, especially if you have a lot of items. It's very easy to update prices. Google Docs is great if you want to include more descriptive text, images, and a more creative layout alongside your pricing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I include images of my products?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. Both Google Docs and Google Sheets allow you to insert images. This is a great way to create a visual catalog and make your price list more engaging for customers.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How can I share my price list with customers?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The most professional way is to download your finished price list as a PDF. You can do this by going to "File" > "Download" > "PDF Document". You can then email the PDF to clients or link to it on your website.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
