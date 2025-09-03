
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
    title: 'Free Bucket List Templates for Google Docs - Printable & Editable',
    description: 'Dream big and plan your adventures with our free, printable bucket list templates for Google Docs. Perfect for travel, seasonal goals, and life aspirations. Easy to customize and check off.',
};


export default function CategoryPage() {
  const categoryName = 'Bucket Lists';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Bucket List Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            List your dreams, goals, and all the things you want to accomplish. Our fun and inspiring bucket list templates are free, easy to edit in Google Docs, and perfect for turning your dreams into a plan.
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
          <h2 className="text-3xl font-bold mb-4">Inspire Your Next Adventure</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A bucket list is more than just a to-do list; it's a collection of your dreams, aspirations, and the experiences you want to have in your lifetime. It's a source of inspiration that encourages you to live life to the fullest and pursue your passions. Whether it's traveling the world, learning a new skill, or achieving personal goals, writing down your desires is the first step toward making them happen. A bucket list helps you focus on what's truly important to you and motivates you to step out of your comfort zone.
            </p>
            <p>
              Our free bucket list templates for Google Docs are designed to make this process fun and creative. We offer a variety of stylish and inspiring designs, from travel-themed lists to seasonal checklists. Each template provides a beautiful backdrop for your dreams, with checkboxes that give you the satisfaction of tracking your progress. Simply choose a design you love, fill it with your goals, and start your journey of a lifetime.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I add my own images to the bucket list?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes! We encourage it. Add photos that inspire you—pictures of destinations you want to visit, or images that represent goals you want to achieve. It makes the list more personal and motivating.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are these templates printable?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. Our bucket list templates are designed to be printed. You can post your list on your wall or keep it in a journal as a constant source of inspiration and a reminder of your goals.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I share my bucket list with friends or family?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, that's a great idea! Sharing your bucket list can be a fun way to find friends with similar goals or to create a shared "couple's bucket list" or "family adventure list." Since it's a Google Doc, you can easily share the link with others.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
