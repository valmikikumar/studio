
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
    title: 'Free Google Slides Templates - Business, Education & More',
    description: 'Deliver stunning presentations with our free, professional Google Slides templates. Find designs for business pitch decks, educational lectures, creative portfolios, and more. Easy to edit and customize.',
};


export default async function CategoryPage() {
  const categorySlug = 'slides';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Slides';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Google Slides Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Create presentations that captivate and persuade. Our collection of free Google Slides templates offers a wide range of professional designs to make your message shine.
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
          <h2 className="text-3xl font-bold mb-4">Present with Confidence and Style</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A great presentation can make or break a deal, a lecture, or a speech. The visual design of your slides is just as important as the content you're delivering. A professional, clean, and engaging slide deck commands attention, enhances comprehension, and makes your message more memorable. It shows your audience that you are prepared, professional, and that you value their time.
            </p>
            <p>
              But designing a beautiful presentation from scratch is time-consuming. Our free Google Slides templates are the perfect solution. We've worked with designers to create a diverse library of themes suitable for any occasion—from corporate pitch decks and business reports to classroom lectures and creative portfolios. Each template comes with a full set of coordinated slides, including title slides, text layouts, image showcases, and infographics, giving you everything you need to build a compelling narrative.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I use a Google Slides template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It's simple. Click the template you want to use, and when it opens, click the "Use template" button in the top-right corner. This will create a copy of the presentation in your own Google Drive, ready for you to edit.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I change the colors and add my logo?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. You can edit the master slides to change the theme colors, fonts, and add your logo to every slide consistently. Go to "View" > "Theme builder" (or "Master") to access and edit the master layouts.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I add charts and diagrams to my presentation?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. Google Slides has built-in tools for creating charts, diagrams, and tables. Many of our templates also come with pre-designed infographic slides that you can easily adapt with your own data.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
