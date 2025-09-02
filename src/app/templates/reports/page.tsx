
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
    title: 'Free Report Templates for Google Docs - Business, Book, School & More',
    description: 'Create professional reports with our free, editable templates for Google Docs. Find formats for business reports, book reports, and other school projects. Easy to customize and print.',
};


export default function CategoryPage() {
  const categoryName = 'Reports';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Report Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Present your findings clearly and professionally. Our free report templates for Google Docs provide a structured format for business, academic, and school reports, ensuring your work is polished and easy to read.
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
          <h2 className="text-3xl font-bold mb-4">Structured Reports for Clear Communication</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Whether in a corporate boardroom or a classroom, a well-structured report is essential for conveying information effectively. A good report presents data, analysis, and conclusions in a logical and organized manner. The format is key: a clean title page, a clear table of contents, proper headings, and consistent styling all contribute to the document's credibility and readability.
            </p>
            <p>
              Our free report templates for Google Docs are designed to give your work a professional framework. We offer templates for various needs, including formal business reports with sections for an executive summary and analysis, as well as simpler formats perfect for student book reports. By starting with a template, you can save time on formatting and focus on researching and writing high-quality content.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Do these templates include a title page and table of contents?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, many of our formal report templates include a professionally designed title page and a pre-formatted table of contents. The table of contents can be easily updated to reflect the headings in your report.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are the templates formatted for a specific citation style (e.g., APA, MLA)?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The templates provide a general professional structure. While they don't enforce a specific citation style, Google Docs has built-in tools to help you add citations and bibliographies in MLA, APA, and Chicago formats, which you can easily use with our templates.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I add charts and graphs to my report?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. You can create charts directly in Google Docs or create them in Google Sheets and easily insert them into your report. This is a great way to visualize your data and make your report more impactful.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
