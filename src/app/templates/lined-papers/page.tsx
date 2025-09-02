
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
    title: 'Free Lined Paper Templates for Google Docs - Printable',
    description: 'Download free, printable lined paper templates for Google Docs. Choose from various spacings like college-ruled and wide-ruled. Perfect for notes, writing, and schoolwork.',
};


export default function CategoryPage() {
  const categoryName = 'Lined Papers';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Lined Paper Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Need some lined paper? Our free, printable templates for Google Docs give you a perfect digital notebook page in seconds. Ideal for students, writers, and anyone who needs a simple, clean writing guide.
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
          <h2 className="text-3xl font-bold mb-4">The Simple Power of a Lined Page</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Sometimes, the simplest tools are the most effective. Lined paper provides a fundamental structure for writing, guiding your handwriting to ensure neatness and readability. It's an essential tool for students taking notes, writers drafting ideas, and anyone jotting down a list. In a digital world, the need for a simple, printable sheet of lined paper hasn't disappeared. Whether you've run out of your physical notebook or need a specific ruling for a project, a digital template can be a lifesaver.
            </p>
            <p>
              Our free lined paper templates for Google Docs are incredibly straightforward. With a single click, you can create a perfectly formatted document of printable lined paper. We offer different standard spacings, such as college-ruled for more text per page and wide-ruled for younger students or those with larger handwriting. It's the quickest and easiest way to get a clean sheet of lined paper, ready for you to print or use for digital handwriting on a tablet.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I print the lined paper?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            After opening the template in Google Docs, simply go to "File" > "Print". The document is formatted for standard paper sizes (like US Letter or A4), so it should print perfectly.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I change the color of the lines?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. The lines in our templates are typically created using a table or drawing object. You can select the lines and use the Google Docs toolbar to change the border color to blue, black, or any other color you prefer.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I type on this paper?</AccordionTrigger>
                        <AccordionContent className-="text-muted-foreground">
                            These templates are designed to be printed for handwriting. While you can type in Google Docs, the text will not automatically align with the lines. The primary purpose is to provide a printable, physical writing guide.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
