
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
    title: 'Free Grocery List Templates for Google Docs & Sheets - Printable',
    description: 'Streamline your shopping with our free, printable grocery list templates for Google Docs and Sheets. Find categorized lists to help you shop smarter and faster. Easy to edit and use.',
};


export default function CategoryPage() {
  const categoryName = 'Grocery Lists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Grocery List Templates for Google Docs & Sheets</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Shop smarter, not harder. Our free, organized grocery list templates help you remember everything you need and save time at the store. Printable and easy to customize in Google Docs or Sheets.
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
          <h2 className="text-3xl font-bold mb-4">The Ultimate Tool for Efficient Shopping</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              We've all been there: you get home from the grocery store only to realize you forgot the one thing you actually needed. A grocery list is the simple solution to this common frustration. It saves you time, money, and stress. By planning your shopping trip, you avoid impulse buys, reduce food waste, and eliminate the need for a second trip to the store. An organized list, especially one categorized by store aisle, can make your shopping trip incredibly efficient.
            </p>
            <p>
              Our free grocery list templates for Google Docs and Google Sheets are designed to help you do just that. We offer a variety of formats, including templates categorized by department (produce, dairy, meat, etc.) to help you navigate the store faster. They are perfect for weekly meal planning and keeping your pantry stocked. Use them digitally on your phone via the Google Docs/Sheets app or print them out to take with you.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Why use a categorized grocery list?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            A categorized list is a game-changer! By grouping items by department (e.g., all produce together, all dairy together), you can move through the store logically without backtracking. This saves a significant amount of time and makes the shopping experience less chaotic.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I share this list with my family or roommates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes! This is a great feature. You can share the Google Doc or Sheet with your partner, family, or roommates. Everyone can add items to the list from their own device, creating a single, collaborative shopping list.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are the templates printable?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. All our list templates are designed to be printer-friendly. If you prefer a physical list you can hold and cross off with a pen, just print it before you head to the store.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
