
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
    title: 'Free Family Tree Templates for Google Docs - Printable & Editable',
    description: 'Trace your roots and visualize your ancestry with our free, printable family tree templates for Google Docs. Perfect for school projects and genealogy enthusiasts. Easy to edit and customize.',
};


export default async function CategoryPage() {
  const categorySlug = 'family-trees';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Family Trees';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Family Tree Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Map out your heritage with our beautifully designed family tree templates. Free, easy to edit in Google Docs, and perfect for sharing with relatives or for a school project. Start building your family story today.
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
          <h2 className="text-3xl font-bold mb-4">Discover and Document Your Ancestry</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A family tree is a powerful way to connect with your past and understand your roots. It's a visual chart that represents your family relationships, tracing your lineage back through generations. Creating a family tree is a rewarding project for anyone interested in genealogy, and it's a classic and beloved assignment for students. It helps bring history to life and creates a cherished document that can be passed down to future generations.
            </p>
            <p>
              Our free family tree templates for Google Docs make it simple to get started. Using the drawing tools within Google Docs, our templates provide a clear, organized structure that you can easily fill in. We offer various styles and sizes, from simple trees for a few generations to more complex charts for extensive family histories. They are perfect for printing, sharing, and presenting your family's unique story.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I edit the names in the family tree?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates use the Google Docs drawing editor. After making a copy, double-click the family tree to open the editor. You can then click on any text box to type in the names of your family members. You can also add new boxes and lines to expand the tree.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I add photos to the family tree?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            While the basic Google Docs drawing tool doesn't easily support adding photos directly into the shapes, you can insert images into the document itself and arrange them around the tree for a scrapbook-style effect.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are these templates good for a school project?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are perfect for school projects! They provide a clean, easy-to-use format that students can fill out to present their family history in a clear and visually appealing way.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
