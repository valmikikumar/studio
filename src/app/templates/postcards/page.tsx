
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
    title: 'Free Postcard Templates for Google Docs - Printable & Editable',
    description: 'Create and send personalized postcards with our free, editable templates for Google Docs. Perfect for travel, thank you notes, and announcements. Easy to customize and print.',
};


export default function CategoryPage() {
  const categoryName = 'Postcards';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Postcard Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Send a personal touch. Our free postcard templates for Google Docs make it easy to create custom cards for any occasion. Add your own photo, write a message, and print or share digitally.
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
          <h2 className="text-3xl font-bold mb-4">A Simple, Heartfelt Way to Connect</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In an age of emails and text messages, receiving a physical postcard in the mail feels extra special. It’s a simple, personal way to share a memory from your travels, send a quick thank you, or announce a special event like a new home. A postcard combines a beautiful image with a short, heartfelt message, creating a small but meaningful connection with friends and family.
            </p>
            <p>
              Our free postcard templates for Google Docs let you become a postcard designer. The templates are set up in standard postcard dimensions with a front and back layout. You can easily add your own favorite photo to the front, and then type your message and the recipient's address on the back. It's a fun, creative, and inexpensive way to create your own unique stationery.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I add my own photo?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The templates have a placeholder image on the front. Just click the image and use the "Replace image" option from the Google Docs toolbar to upload your own picture from your computer or Google Photos.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">What's the best way to print the postcards?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For authentic-feeling postcards, you should print them on heavy cardstock. Download your finished design as a PDF. Many print shops can print double-sided on cardstock, or you can print the front and back on separate sheets and glue them together.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are the templates the correct size for mailing?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates are designed using standard postcard sizes (like 4x6 inches). However, we always recommend checking the latest size and thickness requirements with your local postal service (like USPS) before mailing to ensure you use the correct postage.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
