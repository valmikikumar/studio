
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
    title: 'Free Wedding Checklist Templates for Google Sheets & Docs',
    description: 'Stay organized and stress-free while planning your wedding with our free, comprehensive checklist templates for Google Sheets & Docs. Track tasks, deadlines, and budget.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Checklists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Checklist Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Plan your perfect day without the stress. Our ultimate wedding planning checklist, available for Google Sheets and Docs, helps you track every task from "I do" to the honeymoon.
        </p>
      </section_>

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
          <h2 className="text-3xl font-bold mb-4">Your Roadmap to "I Do"</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Planning a wedding is an exciting journey, but it involves managing countless details and deadlines. A comprehensive wedding checklist is the most essential tool for any engaged couple. It breaks down the entire process into manageable tasks, organized by a timeline, so you know exactly what needs to be done and when. From booking a venue and hiring a photographer 12 months out, to sending invitations and finalizing your guest list, a checklist ensures that no detail, big or small, is overlooked.
            </p>
            <p>
              Our free wedding checklist templates for Google Sheets and Docs are designed to be your ultimate planning companion. We've created a detailed, timeline-based list of tasks that covers everything you need to think about. Our Google Sheets templates are especially powerful, with interactive checkboxes and columns for due dates, budget, and notes. Stay organized, reduce your stress, and enjoy the process of planning your dream wedding.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Which is better for a wedding checklist: Google Sheets or Google Docs?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            We highly recommend Google Sheets. Its spreadsheet format is perfect for a task list. You can sort by due date, track your budget, and use the interactive checkboxes. A Google Doc is a good option for a simpler, printable list.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I customize the checklist?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, completely. Our checklist is a comprehensive guide, but every wedding is unique. You can add, delete, or modify any task to fit your specific plans and timeline.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I share this with my partner or wedding planner?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. That's a key benefit of using Google's platform. You can share the checklist with your fiancé, family members, or wedding planner so everyone can stay updated on the progress and collaborate on the planning process in real-time.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
