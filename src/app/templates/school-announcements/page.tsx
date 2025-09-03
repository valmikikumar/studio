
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
    title: 'Free School Announcement Templates for Google Docs',
    description: 'Share important news with your school community using our free, editable announcement templates for Google Docs. Perfect for events, meetings, and updates. Easy to customize and print.',
};


export default async function CategoryPage() {
  const categorySlug = 'school-announcements';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'School Announcements';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free School Announcement Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Create eye-catching announcements for your school. Our free, easy-to-use flyer templates for Google Docs are perfect for PTO meetings, bake sales, school plays, and other events.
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
          <h2 className="text-3xl font-bold mb-4">Effective Communication for a Stronger School Community</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Clear and timely communication is key to a vibrant and engaged school community. From announcing the next PTO meeting to promoting the annual school play or advertising a bake sale, announcements keep parents, students, and staff informed and involved. An announcement needs to be visually appealing to grab attention and must present the key information—what, when, where, and why—in a clear and concise way.
            </p>
            <p>
              Our free school announcement templates for Google Docs are designed to help you create professional-looking flyers in minutes. We offer a variety of fun, colorful, and school-themed designs that are perfect for any event. The templates are incredibly easy to edit. Just type in your event details, change colors to match your school's, and add your school logo. You can print them for posting around the school or download as a PDF to email to parents.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I use these templates for any school event?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes! They are perfect for a wide range of events, including bake sales, book fairs, parent-teacher conferences, sports days, school concerts, and club meetings.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are the images and graphics easy to change?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. The graphics in the templates can be replaced. You can click on an image and choose "Replace image" to add your school's mascot, photos from past events, or other relevant pictures.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">What is the best way to distribute the announcements?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You have multiple options. You can print the flyers and post them in high-traffic areas around the school. You can also download the announcement as a PDF and attach it to an email newsletter sent to parents, or post it on the school's website or social media pages.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
