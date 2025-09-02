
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
    title: 'Free Wedding Seating Chart Templates for Google Docs',
    description: 'Organize your wedding reception with our free, editable seating chart templates for Google Docs. Find designs to match your theme. Easy to customize and print for your big day.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Seating Charts';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Seating Chart Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Guide your guests to their seats in style. Our free, elegant seating chart templates for Google Docs make it easy to organize your reception and create a beautiful display.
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
          <h2 className="text-3xl font-bold mb-4">A Seamless Seating Experience for Your Guests</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A wedding seating chart is an essential element for an organized and enjoyable reception. It eliminates confusion and ensures that guests can easily find their tables, allowing the celebration to begin smoothly. A well-thought-out seating plan also gives you the opportunity to seat guests with people they know and will enjoy talking to, fostering a warm and convivial atmosphere. Beyond its practical function, a beautifully designed seating chart can serve as a stylish piece of decor at the entrance to your reception venue.
            </p>
            <p>
              Creating a seating chart can feel like a complex puzzle, but our free templates for Google Docs are here to simplify the process. We provide beautifully designed, easy-to-edit formats. Once you have your final guest list and table arrangements, you can quickly type the names into our templates. It's a simple way to create a polished, professional-looking chart that you can have printed for display.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">When should I make my seating chart?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should start working on your seating chart after all your RSVPs have come in and you have a final guest count. This is typically about two to three weeks before the wedding.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do I edit the template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates use tables or text boxes for the guest lists. After making a copy in Google Docs, you can simply click and type to replace the placeholder names with your guests' names and their assigned table numbers.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">What's the best way to display the seating chart?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Most couples print their seating chart on a large poster board and display it on an easel at the entrance of the reception area. After customizing your template, download it as a high-quality PDF and send it to a local or online print shop that offers large-format printing.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
