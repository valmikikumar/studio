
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
    title: 'Free Wedding Day Timeline Templates for Google Docs',
    description: 'Keep your wedding day running smoothly with our free, editable timeline templates for Google Docs. Plan every moment from hair and makeup to the final dance. Perfect for sharing with vendors and your wedding party.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Timelines';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Day Timeline Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Ensure your wedding day is flawless and stress-free. Our free timeline templates for Google Docs help you schedule every detail, keeping your vendors and wedding party perfectly in sync.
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
          <h2 className="text-3xl font-bold mb-4">The Blueprint for a Perfect Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Your wedding day is a whirlwind of happy moments, but ensuring everything happens on schedule requires a plan. A wedding day timeline is an incredibly detailed schedule that outlines the entire day, from the moment you wake up until the final farewell. It's an essential tool for you, your wedding party, and especially your vendors (like your photographer, caterer, and DJ). A clear timeline ensures that everyone knows where they need to be and when, which is the key to a relaxed, stress-free celebration where you can focus on enjoying every moment.
            </p>
            <p>
              Our free wedding day timeline templates for Google Docs provide a comprehensive framework for you to build your schedule. We've included all the key events you'll need to plan for, such as hair and makeup, getting-dressed photos, the first look, ceremony start time, and all the reception events. The templates are easy to edit, print, and share, making it simple to keep your entire wedding team on the same page.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Who should I share my wedding timeline with?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should share the timeline with your partner, your parents, your entire wedding party, and all of your vendors (photographer, videographer, caterer, venue coordinator, DJ/band, hair and makeup artists, and transportation). This ensures everyone is working from the same schedule.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">When should I create the timeline?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You can start a draft of your timeline early in the planning process, but you'll finalize it about a month before the wedding, once you have confirmed all your vendor arrival and departure times. You should send the final version to everyone about one to two weeks before the wedding.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Should I create different versions of the timeline?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It can be very helpful to create a few versions. For example, a detailed one for your vendors, and a more simplified, high-level version for your wedding party and parents that just highlights the key moments they need to be ready for.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
