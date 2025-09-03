
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Resignation Letter Templates for Google Docs - Professional & Simple',
    description: 'Leave your job gracefully with our free, professional resignation letter templates for Google Docs. Find simple, formal formats to maintain a positive relationship. Easy to edit and use.',
};


export default async function CategoryPage() {
  const categorySlug = 'resignation-letters';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Resignation Letters';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Resignation Letter Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Resign from your position professionally and politely. Our free, easy-to-use resignation letter templates provide the correct formal structure, helping you leave on good terms.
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
          <h2 className="text-3xl font-bold mb-4">Leaving on a High Note</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              How you leave a job is just as important as how you start one. A formal resignation letter is a crucial part of leaving your position gracefully and professionally. It's an official document that confirms your intent to leave, states your final day of employment, and serves as a formal record for HR. Submitting a well-written, respectful resignation letter helps you maintain a positive relationship with your former employer, which can be invaluable for future references and networking.
            </p>
            <p>
              Our free resignation letter templates for Google Docs take the stress out of writing this important document. They are structured in a standard business letter format and contain polite, professional language that you can adapt to your situation. The templates ensure you include all the necessary information, allowing you to handle your departure with class and professionalism.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What information must I include in my resignation letter?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Your letter must clearly state your intention to resign, your job title, and your last day of work. It's also professional to briefly thank your employer for the opportunity. Our templates have placeholders for all of this.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Do I need to state my reason for leaving?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            No, you are not required to give a reason. It is perfectly acceptable to keep the letter brief and to the point. If you do choose to give a reason, keep it positive and professional. Avoid any negative comments about the company or its employees.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How much notice should I give?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The standard professional notice period is two weeks. Check your employment contract or company handbook, as it may specify a required notice period. Providing at least two weeks' notice is a common courtesy that is highly recommended.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
