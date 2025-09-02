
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
    title: 'Free Wedding Ceremony Script Templates for Google Docs',
    description: 'Craft the perfect wedding ceremony with our free, editable script templates for Google Docs. Find formats for traditional, modern, and non-religious ceremonies. Easy to customize for your special day.',
};


export default function CategoryPage() {
  const categoryName = 'Ceremony Scripts';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Wedding Ceremony Script Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Create a personal and memorable wedding ceremony. Our free script templates for Google Docs provide a complete framework that you can customize to tell your unique love story.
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
          <h2 className="text-3xl font-bold mb-4">The Heart of Your Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The wedding ceremony is the most meaningful part of your special day. It's the moment you publicly declare your love and commitment to each other. While many couples rely on their officiant to lead the ceremony, creating your own script allows you to personalize this pivotal moment, making it a true reflection of your relationship and values. A script ensures the ceremony flows smoothly and includes all the elements that are important to you, from your vows to special readings.
            </p>
            <p>
              Our free wedding ceremony script templates for Google Docs provide a complete, structured outline to help you get started. We offer templates for different styles, including traditional, modern, and non-religious ceremonies. They include all the key components: the processional, opening remarks, readings, exchange of vows and rings, the pronouncement, and the recessional. Use them as a starting point to build a ceremony that is uniquely and beautifully yours.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Who should use a ceremony script template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            These templates are perfect for couples who are writing their own ceremony, especially if a friend or family member is acting as the officiant. They are also a great tool for couples to use with a professional officiant to outline their preferences and desired flow for the service.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I customize the script to include our own vows?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. The templates have placeholders for vows, and we strongly encourage you to replace them with your own personal promises to each other. This is the most personal part of the ceremony.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can we add our own readings or rituals?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. The templates are fully editable. You can easily add sections for special poems, readings by family members, or unity rituals like a sand ceremony or candle lighting.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
