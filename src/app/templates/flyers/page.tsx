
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
    title: 'Free Flyer Templates for Google Docs - Printable & Editable',
    description: 'Promote your event, business, or cause with our free, eye-catching flyer templates for Google Docs. Easy to customize, print, and share. Perfect for any occasion.',
};


export default function CategoryPage() {
  const categoryName = 'Flyers';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Flyer Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Get the word out with our stunning collection of flyer templates. Whether you're promoting an event, a sale, or a grand opening, our free Google Docs templates are designed to grab attention and get results.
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
          <h2 className="text-3xl font-bold mb-4">Make Your Message Unforgettable</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a world saturated with digital noise, a well-designed flyer is a powerful and direct way to capture attention. It's a tangible piece of marketing that people can hold, read, and act upon. From promoting a local event or a business sale to announcing a new service or searching for a lost pet, a flyer is a versatile and effective communication tool. It allows you to convey key information quickly and visually, making a lasting impression on your target audience.
            </p>
            <p>
              Designing an effective flyer, however, requires a good balance of text, imagery, and layout to be successful. That’s where our free flyer templates for Google Docs come in. We offer a diverse range of professionally designed templates suitable for any purpose. Forget about struggling with complicated design software; with our templates, you can create a high-impact, professional-looking flyer in just a few minutes.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I customize the images and colors on the flyers?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. All our flyer templates are fully customizable. You can easily replace the placeholder images with your own photos, change the color scheme to match your brand or event theme, and modify the fonts to fit your style.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are these flyers easy to print?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are designed for easy printing. Our templates are formatted to standard paper sizes (like Letter or A4). Once you're done editing in Google Docs, you can download the flyer as a high-quality PDF, which is the best format for printing at home or at a professional print shop.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I use these templates for my business?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, our templates are free for both personal and commercial use. They are perfect for small businesses, non-profits, schools, and individuals looking to create professional marketing materials without a large budget.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
