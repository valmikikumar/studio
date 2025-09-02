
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
    title: 'Free Packing List Templates for Google Docs & Sheets - Printable',
    description: 'Never forget an essential item again with our free, printable packing list templates for Google Docs & Sheets. Find categorized lists for any type of vacation or trip.',
};


export default function CategoryPage() {
  const categoryName = 'Packing Lists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Packing List Templates for Google Docs & Sheets</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Pack smarter and travel lighter. Our free, comprehensive packing list templates help you organize everything you need for your next trip, ensuring you don't leave anything important behind.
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
          <h2 className="text-3xl font-bold mb-4">The Secret to Stress-Free Packing</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The excitement of an upcoming trip can quickly turn into last-minute packing panic. A packing list is a traveler's best friend, transforming a chaotic scramble into an organized, stress-free process. By creating a list of everything you need, you can pack methodically, avoid overpacking, and gain the peace of mind that comes from knowing you haven't forgotten your toothbrush, your passport, or your phone charger.
            </p>
            <p>
              Our free packing list templates for Google Docs and Google Sheets are designed to get you organized. We offer categorized lists that group items together—like clothing, toiletries, and electronics—so you can pack efficiently. The templates are fully editable, so you can tailor them to your specific destination and travel style. Use them on your computer, collaborate on a shared list with a travel partner, or print them out for the satisfaction of checking items off by hand.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Why are the lists categorized?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Categorized lists make packing much more efficient. Instead of running all over your house, you can focus on one area at a time (e.g., gather all your clothes, then all your toiletries). This helps ensure you don't miss anything.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I customize the categories and items?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, completely. Our lists are just a starting point. You can add, remove, or rename any category or item to create a packing list that is perfect for your trip, whether it's a beach vacation, a business conference, or a hiking adventure.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Which is better for a packing list: Google Docs or Google Sheets?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Both are great options. Google Sheets is excellent for its checkbox functionality and easy-to-sort columns. Google Docs offers more flexibility in design and is great for simple, printable lists.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
