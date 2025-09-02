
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
    title: 'Free Checklist Templates for Google Docs & Sheets - Printable',
    description: 'Get organized with our free, printable checklist templates for Google Docs & Sheets. Find to-do lists, task lists, and checklists for any project. Easy to customize and use.',
};


export default function CategoryPage() {
  const categoryName = 'Checklists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Checklist Templates for Google Docs & Sheets</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Stay on track and get things done. Our simple and effective checklist templates are perfect for managing tasks, projects, and daily to-do lists. Free, printable, and easy to use in Google Docs or Sheets.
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
          <h2 className="text-3xl font-bold mb-4">The Simple Satisfaction of Checking It Off</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A checklist is one of the most simple yet powerful productivity tools. It helps you break down large projects into manageable tasks, ensures you don't forget important steps, and provides a clear sense of progress and accomplishment. The act of checking an item off a list is psychologically satisfying and motivates you to keep going. From daily to-do lists and project task lists to packing lists and cleaning schedules, checklists bring order to chaos.
            </p>
            <p>
              Our free checklist templates for Google Docs and Google Sheets are designed for clarity and simplicity. We provide clean, organized formats with checkboxes that are easy to use. Google Sheets is excellent for longer, more complex lists, while Google Docs offers great printable formats. Choose a template, customize it with your tasks, and start experiencing the productivity and peace of mind that comes with being well-organized.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Should I use Google Docs or Google Sheets for my checklist?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It depends on your needs. Google Sheets is great for managing longer task lists, as you can easily sort, filter, and add more rows. Google Docs is perfect for creating simple, nicely formatted checklists that are easy to print and use physically.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do the checkboxes work?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            In Google Docs, we use the interactive checkbox feature. You can just click the box to check it off. In Google Sheets, you can use the same feature or simply type an "x" or other character in the checkbox column to mark a task as complete.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I share my checklist with others?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. Because the templates are in Google's ecosystem, you can easily share your checklist with family members for a grocery list or with colleagues for a team project. Everyone can see the progress and check off items in real-time.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
