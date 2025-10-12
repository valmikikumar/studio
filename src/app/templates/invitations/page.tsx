
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Invitation Templates for Google Docs - Party, Event & More',
    description: 'Create beautiful invitations for any occasion with our free, editable templates for Google Docs. Perfect for parties, events, and gatherings. Easy to customize, print, or share digitally.',
};


export default async function CategoryPage() {
  const categoryName = 'Invitations';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I edit the text on the invitation?",
      answer: "It's very simple. After you make a copy of the template in Google Docs, just click on the placeholder text (like \"You're Invited!\") and type in your own information, including the event type, date, time, location, and RSVP details."
    },
    {
      question: "Can I print these invitations?",
      answer: "Yes, they are perfect for printing. For the best results, we recommend printing on a heavy paper or cardstock. You can download the finished invitation as a PDF from Google Docs for high-quality printing at home or at a local print shop."
    },
    {
      question: "Can I send the invitations digitally?",
      answer: "Absolutely. A great way to go paperless is to download your final design as a PDF or even a JPEG image (\"File\" > \"Download\" > \"JPEG image\"). You can then email it to your guests or send it via a messaging app."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Invitation Templates for Google Docs"
        pageDescription="Set the tone for your next celebration. Our free, stylish invitation templates for Google Docs make it easy to create personalized invites for birthdays, holidays, and any event worth celebrating."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
