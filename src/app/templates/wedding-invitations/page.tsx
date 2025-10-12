
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Invitation Templates for Google Docs - Printable',
    description: 'Announce your special day with our beautiful, free wedding invitation templates for Google Docs. Find elegant, modern, and rustic designs. Easy to edit, print, and mail.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding Invitations';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What's the best paper to print invitations on?",
      answer: "For a high-quality feel, we highly recommend printing your invitations on heavy cardstock (at least 100-110 lb). You can choose from various finishes like matte, glossy, or linen to match your style."
    },
    {
      question: "Can I change the colors to match my wedding theme?",
      answer: "Yes. Every element in our Google Docs templates is editable. You can change the font colors, background colors, and colors of any graphical elements to perfectly coordinate with your wedding's color palette."
    },
    {
      question: "Can you also provide templates for RSVP cards and other inserts?",
      answer: "Yes, we have separate categories for Wedding RSVP cards, Save the Dates, and other wedding stationery. You can often find designs that coordinate with our invitation templates to create a complete, cohesive stationery suite."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Invitation Templates"
        pageDescription="Set the perfect tone for your wedding day. Our collection of free, customizable invitation templates for Google Docs makes it easy to create an invite that reflects your style, without the high cost."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The First Glimpse of Your Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The wedding invitation is one of an essential element of your wedding. It's the very first thing your guests will see, and it sets the entire mood and expectation for your celebration. It not only provides the critical information—who, what, where, and when—but it also communicates your wedding's theme and level of formality. A beautiful invitation gets your guests excited and makes them feel honored to be a part of your special day.
            </p>
            <p>
              Custom wedding invitations can be a significant expense, but they don't have to be. Our free wedding invitation templates for Google Docs allow you to create stunning, high-quality invitations for a fraction of the cost. We offer a wide array of designs, from classic and elegant to modern and rustic. Each template is easy to personalize with your details, colors, and fonts, giving you a designer look for free.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
