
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
    title: 'Free Certificate Templates for Google Docs - Printable & Editable',
    description: 'Recognize achievement and celebrate success with our free, professional certificate templates for Google Docs. Perfect for schools, businesses, and clubs. Easily customizable and printable.',
};


export default function CategoryPage() {
  const categoryName = 'Certificates';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Certificate Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Acknowledge accomplishments with style. Our beautiful, free certificate templates for Google Docs make it easy to create professional awards for any occasion. Fully editable, printable, and ready in minutes.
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
          <h2 className="text-3xl font-bold mb-4">Celebrating Milestones with Professional Certificates</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Recognizing effort, achievement, and participation is a powerful way to boost morale, encourage continued excellence, and show appreciation. A certificate is a tangible symbol of accomplishment that holds significant value for the recipient. Whether it's for completing a course, winning a competition, or acknowledging years of service, a well-designed certificate formalizes the recognition and makes the moment more memorable.
            </p>
            <p>
              Creating a polished certificate from scratch can be time-consuming. Our free certificate templates for Google Docs provide a quick and easy solution. Choose from a wide variety of professional designs—from formal and elegant to fun and modern—to perfectly match the tone of your award. Each template is fully customizable, allowing you to create a personalized certificate that will be cherished for years to come.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What kind of certificates can I create?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates are versatile and can be adapted for almost any purpose, including certificates of achievement, completion, appreciation, participation, excellence, and awards for school, sports, or corporate settings.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do I add names and dates to the template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            After making a copy of the template in Google Docs, all the text fields are fully editable. You can simply click on the placeholder text (like "[Recipient Name]") and type in your own information. You can also change the font, size, and color of the text.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I add a logo or signature to the certificate?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. You can easily insert your company, school, or organization's logo into the document. For signatures, you can either sign the printed certificate by hand or insert a digital image of a signature for a fully electronic award.
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-4">
                        <AccordionTrigger className="text-lg font-bold">What's the best paper to print certificates on?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For a more official and durable feel, we recommend printing your certificates on a heavier paper, such as cardstock or parchment paper. This will give them a professional weight and finish that standard printer paper lacks.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
