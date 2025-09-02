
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
    title: 'Free Wedding Guest List Templates for Google Sheets',
    description: 'Manage your wedding guest list with ease using our free, smart templates for Google Sheets. Track names, addresses, RSVPs, gifts, and more in one organized place.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Guest Lists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Guest List Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            The ultimate tool for organizing your wedding guests. Our free Google Sheets templates help you manage contact info, track RSVPs, count meals, and even log thank-you notes, all in one place.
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
          <h2 className="text-3xl font-bold mb-4">Effortless Guest List Management</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Compiling and managing your wedding guest list is one of the biggest and most complex tasks in wedding planning. It's not just a list of names; it's a dynamic database that you'll use to address invitations, track RSVPs, plan your seating chart, and send thank-you cards. Keeping this information organized from the start is crucial for a smooth and stress-free planning process.
            </p>
            <p>
              Our free wedding guest list templates for Google Sheets are the perfect solution. Designed as a powerful spreadsheet, they provide all the columns you need to stay on top of every detail. Track household groups, contact information, invitation status, meal choices, gifts received, and whether a thank-you card has been sent. The spreadsheet format makes it easy to sort, filter, and get accurate headcounts, giving you a powerful tool to manage your guests from start to finish.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Why use Google Sheets for a guest list?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Google Sheets is ideal because it's a powerful, collaborative spreadsheet. You can easily sort by name, table number, or RSVP status. You can get an instant, accurate count of your "yes" responses, and you can share it with your partner or family so everyone can contribute to gathering addresses.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can this template help with sending invitations?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. By collecting all your guests' mailing addresses in the template, you'll have a single, organized source of truth when it comes time to address your wedding invitations. It helps prevent mistakes and ensures no one is forgotten.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Does the template help with thank-you cards?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. There is a column to record the gift received from each guest and a checkbox to mark when you've sent a thank-you note. This makes an often overwhelming post-wedding task much more manageable.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
