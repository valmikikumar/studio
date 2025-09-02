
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
    title: 'Free Save the Date Templates for Google Docs - Printable',
    description: 'Announce your wedding date with our beautiful, free Save the Date templates for Google Docs. Easy to customize with your photo and details. Printable and perfect for mailing.',
};


export default function CategoryPage() {
  const categoryName = 'Save the Dates';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Save the Date Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Let your guests know a celebration is on the way! Our free, easy-to-edit Save the Date templates for Google Docs are the perfect way to announce your big day in style.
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
          <h2 className="text-3xl font-bold mb-4">Give Your Guests a Heads-Up</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A Save the Date card is a pre-invitation that officially announces your wedding date and location, giving your guests plenty of advance notice to make travel arrangements and mark their calendars. It's the first official piece of your wedding stationery and sets the tone for your entire event. It's a fun and exciting way to share your big news with friends and family.
            </p>
            <p>
              Our free Save the Date templates for Google Docs make it incredibly simple to create a beautiful announcement. We offer a variety of stylish designs, many of which are perfect for showcasing a favorite engagement photo. The templates are easy to customize with your names, date, and wedding location. In just a few minutes, you can have a professional-quality Save the Date card ready to print and mail.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">When should we send out Save the Dates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should send out Save the Dates about 6 to 8 months before your wedding. If you're having a destination wedding or getting married on a holiday weekend, it's best to send them 9 to 12 months in advance to give guests extra time to plan.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Who should receive a Save the Date?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Everyone you plan on inviting to the wedding should receive a Save the Date. It's important to remember that if someone receives a Save the Date, they must also receive a formal wedding invitation later on.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How do I add our photo to a template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It's easy. Our photo-based templates have a placeholder image. Just click it, select "Replace image" from the toolbar, and upload your favorite engagement picture from your computer.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
