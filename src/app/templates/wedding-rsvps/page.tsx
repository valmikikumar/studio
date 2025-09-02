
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
    title: 'Free Wedding RSVP Card Templates for Google Docs - Printable',
    description: 'Easily collect guest responses with our free, printable wedding RSVP card templates for Google Docs. Find designs to match your invitations. Simple to edit and mail.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding RSVP’s';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding RSVP Card Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Make it easy for your guests to respond. Our free wedding RSVP card templates for Google Docs are easy to customize, print, and include with your invitations.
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
          <h2 className="text-3xl font-bold mb-4">Getting an Accurate Headcount</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The RSVP card is a small but mighty piece of your wedding invitation suite. Its primary purpose is to help you get an accurate headcount for your caterer, but it also does so much more. It can be used to gather meal preferences, get song requests, or ask for a favorite memory of the couple. A clear and simple RSVP card makes it easy for your guests to reply, which in turn makes your planning process much smoother.
            </p>
            <p>
              Our free wedding RSVP card templates for Google Docs are designed to be the perfect companion to your invitations. We offer a variety of styles to match our invitation templates, creating a cohesive look. They are formatted to standard sizes and are incredibly easy to edit with your RSVP date, meal options, and return address.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What is a typical RSVP deadline?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should set your RSVP deadline for about three to four weeks before your wedding date. This gives you enough time to get a final headcount to your caterer and finalize your seating chart without having to chase down late responses.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Should I put a stamp on the return envelope?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, it is proper wedding etiquette to pre-address and pre-stamp the return envelope for your RSVP cards. This is a thoughtful gesture that makes it as easy as possible for your guests to reply.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I do online RSVPs instead?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely! Online RSVPs are becoming very popular. If you choose this option, you can use our RSVP card templates to create a small "details" card that directs guests to your wedding website to RSVP, instead of having them mail a card back.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
