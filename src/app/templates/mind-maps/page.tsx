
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
    title: 'Free Mind Map Templates for Google Docs - Brainstorm & Organize Ideas',
    description: 'Unleash your creativity with our free mind map templates for Google Docs. Perfect for brainstorming, project planning, and note-taking. Visually organize your ideas with ease.',
};


export default function CategoryPage() {
  const categoryName = 'Mind Maps';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Mind Map Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Visually connect your thoughts and brainstorm more effectively. Our free mind map templates for Google Docs provide a simple, powerful way to organize ideas, plan projects, and foster creativity.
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
          <h2 className="text-3xl font-bold mb-4">Unlock Your Brain's Potential</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Mind mapping is a highly effective technique for capturing and organizing information. Unlike linear note-taking, a mind map allows you to brainstorm organically, starting with a central idea and branching out into related concepts. This visual approach mirrors how our brains naturally work, making it easier to see connections, generate new ideas, and retain information. It's an invaluable tool for students, writers, project managers, and anyone looking to bring structure to their creative process.
            </p>
            <p>
              Our free mind map templates for Google Docs give you the framework to start mapping right away. Using the built-in drawing tools in Google Docs, our templates provide a central topic and connecting branches that you can easily edit, color-code, and expand. Whether you're outlining an essay, planning a new business venture, or studying for an exam, our templates provide a simple, accessible way to harness the power of visual thinking.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I edit the mind map in Google Docs?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates use the Google Docs drawing tool. After making a copy, simply double-click the drawing area to open the editor. From there, you can edit text in the shapes, add new shapes and lines, and change colors to customize your map.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Is this suitable for collaborative brainstorming?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes! One of the best features is that you can share your Google Doc with your team. Everyone can access the drawing editor to add their ideas to the mind map in real-time, making it a fantastic tool for group brainstorming sessions.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I insert images or links into my mind map?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            While the Google Docs drawing tool is more basic than dedicated mind mapping software, you can insert images and basic shapes. For links, you can add them to the text within the shapes or in the main body of the document outside the drawing itself.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
