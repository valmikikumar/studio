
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
    title: 'Free Invitation Templates for Google Docs - Party, Event & More',
    description: 'Create beautiful invitations for any occasion with our free, editable templates for Google Docs. Perfect for parties, events, and gatherings. Easy to customize, print, or share digitally.',
};


export default function CategoryPage() {
  const categoryName = 'Invitations';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Invitation Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Set the tone for your next celebration. Our free, stylish invitation templates for Google Docs make it easy to create personalized invites for birthdays, holidays, and any event worth celebrating.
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
          <h2 className="text-3xl font-bold mb-4">Start the Party with the Perfect Invitation</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              An invitation is the first glimpse your guests get of an upcoming event. It sets the tone, builds excitement, and provides all the essential information they need to know. A well-designed invitation shows your guests that you've put thought and care into your event, making them feel special and eager to attend. Whether it's a casual backyard barbecue, a formal dinner party, or a milestone birthday celebration, the invitation is a crucial first step.
            </p>
            <p>
              You don't need to be a graphic designer or spend a lot of money to create beautiful invitations. Our free invitation templates for Google Docs are here to help. We offer a wide variety of designs to suit any theme or occasion. Each template is easy to customize with your own event details, photos, and color schemes. Create a stunning, personalized invitation in minutes and get ready to celebrate.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I edit the text on the invitation?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It's very simple. After you make a copy of the template in Google Docs, just click on the placeholder text (like "You're Invited!") and type in your own information, including the event type, date, time, location, and RSVP details.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I print these invitations?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are perfect for printing. For the best results, we recommend printing on a heavy paper or cardstock. You can download the finished invitation as a PDF from Google Docs for high-quality printing at home or at a local print shop.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I send the invitations digitally?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. A great way to go paperless is to download your final design as a PDF or even a JPEG image ("File" > "Download" > "JPEG image"). You can then email it to your guests or send it via a messaging app.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
