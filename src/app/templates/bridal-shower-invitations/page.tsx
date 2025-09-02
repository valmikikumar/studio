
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
    title: 'Free Bridal Shower Invitation Templates for Google Docs',
    description: 'Celebrate the bride-to-be with our beautiful, free bridal shower invitation templates for Google Docs. Find elegant, modern, and fun designs. Easy to edit, print, and share.',
};


export default function CategoryPage() {
  const categoryName = 'Bridal Shower Invitations';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Bridal Shower Invitation Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Invite friends and family to celebrate the future bride with a beautiful invitation. Our free, customizable Google Docs templates make it easy to create the perfect invite for any bridal shower theme.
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
          <h2 className="text-3xl font-bold mb-4">An Invitation to Celebrate Love and Friendship</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A bridal shower is a joyful celebration of the bride-to-be, a time for friends and family to gather, share advice, and "shower" her with gifts and good wishes before her big day. The invitation sets the tone for this special event. It's the first glimpse guests will have of the party's theme and style. A beautiful, well-designed invitation makes guests feel special and builds excitement for the celebration.
            </p>
            <p>
              You don't need to spend a fortune to send out gorgeous invitations. Our free bridal shower invitation templates for Google Docs are here to help. We offer a range of styles, from elegant and floral to modern and minimalist, to match any party theme. The templates are incredibly easy to edit with all your party details: the bride's name, the date, time, location, and registry information.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What information should I include on a bridal shower invitation?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            You should include the name of the bride-to-be, the date, time, and address of the party, the host's name and contact information for RSVPs, and any gift registry details.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I print these invitations at home?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. For the best look and feel, we recommend printing on heavy cardstock. After customizing your invitation in Google Docs, you can download it as a high-quality PDF, which is perfect for printing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I send these invitations digitally to save on postage?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. A great paperless option is to download your finished invitation as a JPEG image or PDF. You can then easily email it to your guests or send it via text or a messaging app.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
