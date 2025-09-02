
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
    title: 'Free Excuse Letter Templates for Google Docs - School & Work',
    description: 'Create a formal excuse letter for school or work with our free, editable templates for Google Docs. Find formats for sick days, appointments, and other absences.',
};


export default function CategoryPage() {
  const categoryName = 'Excuse Letters';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Excuse Letter Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Easily write a formal note to explain an absence from school or work. Our free, simple templates for Google Docs provide the correct format for any situation.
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
          <h2 className="text-3xl font-bold mb-4">Formal and Respectful Absence Notes</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Whether for a student missing a day of school or an employee needing to document an absence, an excuse letter is a formal piece of communication that shows responsibility and respect. Writing a proper letter is important for maintaining good records and a positive relationship with a school or employer. It needs to be clear, concise, and contain all the necessary information: the name of the person, the date(s) of absence, and a brief, honest reason for the absence.
            </p>
            <p>
              Our free excuse letter templates for Google Docs make writing these notes simple. We provide a standard, professional letter format that you can quickly fill in. The templates ensure you include all the required information in a respectful tone. It's the easiest way to handle the necessary paperwork for absences due to illness, appointments, or other personal matters.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What information should I include in an excuse letter?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should always include the date, your name (or your child's name), the dates of the absence, a brief and clear reason for the absence (e.g., "due to a scheduled doctor's appointment"), and a closing. Our templates have placeholders for all this information.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Do I need to provide a lot of detail about the reason for absence?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            No, it's best to be brief and to the point. You do not need to share private medical details. A simple statement like "due to illness" or "for a family matter" is usually sufficient.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How should I submit the letter?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            This depends on the school or employer's policy. You can print the letter and sign it to be delivered by hand, or you can download it as a PDF from Google Docs and email it to the appropriate person.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
