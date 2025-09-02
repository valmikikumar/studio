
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
    title: 'Free Notes Templates for Google Docs - Cornell, Meeting, Study & More',
    description: 'Organize your thoughts with our free notes templates for Google Docs. Find printable formats for meeting minutes, study notes, Cornell notes, and daily planning. Easy to use and customize.',
};


export default function CategoryPage() {
  const categoryName = 'Notes';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Notes Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Capture, organize, and review your ideas more effectively. Our free note-taking templates for Google Docs provide structured layouts for meetings, classes, and brainstorming sessions.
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
          <h2 className="text-3xl font-bold mb-4">Structure for Smarter Note-Taking</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Effective note-taking is a skill that enhances learning, boosts productivity, and ensures important information isn't forgotten. However, a blank page can often lead to disorganized, hard-to-decipher notes. A structured template provides a framework that guides you to capture information in a logical, clear, and reviewable format. Whether you're in a fast-paced meeting, a dense lecture, or a creative brainstorming session, the right template can transform your notes from a simple transcript into a powerful tool for action and recall.
            </p>
            <p>
              Our collection of free notes templates for Google Docs offers a variety of proven formats to suit your needs. We have templates for meeting minutes that include sections for attendees, agenda items, and action points. For students, we offer formats like the Cornell Note-Taking System, which is scientifically designed to improve retention and study efficiency. By using a template, you can focus on the content, knowing the structure is already optimized for clarity and effectiveness.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What is the Cornell Note-Taking System?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The Cornell method is a note-taking system that divides a single page into three sections: a main right column for in-class notes, a smaller left column for questions or keywords, and a summary section at the bottom. Our Cornell notes template has this layout pre-built for you, making it easy to apply this effective study technique.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I use these templates for digital note-taking?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are perfect for digital use. You can type directly into the Google Docs template on your laptop or tablet during a meeting or class. The document is saved automatically to your Google Drive, so you can access your notes from any device.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are these templates printable?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. If you prefer taking notes by hand, you can print any of our templates to use as a physical worksheet. They are designed in standard paper sizes for easy printing.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
