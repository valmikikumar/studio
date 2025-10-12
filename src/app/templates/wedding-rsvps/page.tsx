
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding RSVP Card Templates for Google Docs - Printable',
    description: 'Easily collect guest responses with our free, printable wedding RSVP card templates for Google Docs. Find designs to match your invitations. Simple to edit and mail.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding RSVP’s';
  const categoryTemplates = await getTemplates('wedding-rsvps');

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What is a typical RSVP deadline?",
      answer: "You should set your RSVP deadline for about three to four weeks before your wedding date. This gives you enough time to get a final headcount to your caterer and finalize your seating chart without having to chase down late responses."
    },
    {
      question: "Should I put a stamp on the return envelope?",
      answer: "Yes, it is proper wedding etiquette to pre-address and pre-stamp the return envelope for your RSVP cards. This is a thoughtful gesture that makes it as easy as possible for your guests to reply."
    },
    {
      question: "Can I do online RSVPs instead?",
      answer: "Absolutely! Online RSVPs are becoming very popular. If you choose this option, you can use our RSVP card templates to create a small \"details\" card that directs guests to your wedding website to RSVP, instead of having them mail a card back."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding RSVP Card Templates"
        pageDescription="Make it easy for your guests to respond. Our free wedding RSVP card templates for Google Docs are easy to customize, print, and include with your invitations."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Getting an Accurate Headcount</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The RSVP card is a small but mighty piece of your wedding invitation suite. Its primary purpose is to help you get an accurate headcount for your caterer, but it also does so much more. It can be used to gather meal preferences, get song requests, or ask for a favorite memory of the couple. A clear and simple RSVP card makes it easy for your guests to reply, which in turn makes your planning process much smoother.
            </p>
            <p>
              Our free wedding RSVP card templates for Google Docs are designed to be the perfect companion to your invitations. We offer a variety of styles to match our invitation templates, creating a cohesive look. They are formatted to standard sizes and are incredibly easy to edit with your RSVP date, meal options, and return address.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
