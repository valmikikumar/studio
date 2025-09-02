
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
    title: 'Free Wedding Invitation Templates for Google Docs - Printable',
    description: 'Announce your special day with our beautiful, free wedding invitation templates for Google Docs. Find elegant, modern, and rustic designs. Easy to edit, print, and mail.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Invitations';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Invitation Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Set the perfect tone for your wedding day. Our collection of free, customizable invitation templates for Google Docs makes it easy to create an invite that reflects your style, without the high cost.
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
          <h2 className="text-3xl font-bold mb-4">The First Glimpse of Your Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The wedding invitation is one of an essential element of your wedding. It's the very first thing your guests will see, and it sets the entire mood and expectation for your celebration. It not only provides the critical information—who, what, where, and when—but it also communicates your wedding's theme and level of formality. A beautiful invitation gets your guests excited and makes them feel honored to be a part of your special day.
            </p>
            <p>
              Custom wedding invitations can be a significant expense, but they don't have to be. Our free wedding invitation templates for Google Docs allow you to create stunning, high-quality invitations for a fraction of the cost. We offer a wide array of designs, from classic and elegant to modern and rustic. Each template is easy to personalize with your details, colors, and fonts, giving you a designer look for free.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What's the best paper to print invitations on?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For a high-quality feel, we highly recommend printing your invitations on heavy cardstock (at least 100-110 lb). You can choose from various finishes like matte, glossy, or linen to match your style.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I change the colors to match my wedding theme?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. Every element in our Google Docs templates is editable. You can change the font colors, background colors, and colors of any graphical elements to perfectly coordinate with your wedding's color palette.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can you also provide templates for RSVP cards and other inserts?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, we have separate categories for Wedding RSVP cards, Save the Dates, and other wedding stationery. You can often find designs that coordinate with our invitation templates to create a complete, cohesive stationery suite.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
