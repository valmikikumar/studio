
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
    title: 'Free Packing Slip Templates for Google Sheets & Docs',
    description: 'Ensure accurate shipments with our free, professional packing slip templates for Google Sheets and Docs. Easy to edit and print. Perfect for e-commerce and small businesses.',
};


export default function CategoryPage() {
  const categoryName = 'Packing Slips';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Packing Slip Templates for Google Sheets & Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Streamline your shipping process and reduce errors. Our free packing slip templates make it easy to create clear, professional documentation for every order. Ideal for online stores and businesses.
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
          <h2 className="text-3xl font-bold mb-4">Accuracy and Professionalism in Every Shipment</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              For any business that ships products, a packing slip is an essential document. It serves as a comprehensive checklist of the items included in a shipment, ensuring both the sender and the recipient can verify the contents of the package. A clear and accurate packing slip reduces shipping errors, simplifies returns, and provides a professional touch that builds customer confidence and satisfaction. It's a critical component of a smooth and efficient order fulfillment process.
            </p>
            <p>
              Our free packing slip templates for Google Sheets and Google Docs provide a simple, effective solution. The templates include all the necessary fields: your company's information, the customer's shipping address, order details, and itemized lists with quantities and descriptions. Using a standardized template ensures that your documentation is consistent and professional for every order you send out.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What is the difference between a packing slip and an invoice?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            A packing slip details the physical items contained within the shipment and is included with the package. An invoice is a financial document that requests payment for the goods and is typically sent separately (often via email). A packing slip usually does not include prices.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Should I use Google Docs or Google Sheets?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Both work well, but Google Sheets is often preferred for its grid layout, which makes it easy to list items, quantities, and SKU numbers in a clean, organized table. Google Docs can be used for a more free-form or stylized slip.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I add my company logo?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. Our templates are fully customizable. You can easily add your business logo, contact information, and even a personalized thank-you message to enhance your branding.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
