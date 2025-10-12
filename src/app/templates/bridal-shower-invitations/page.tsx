
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Bridal Shower Invitation Templates for Google Docs',
    description: 'Celebrate the bride-to-be with our beautiful, free bridal shower invitation templates for Google Docs. Find elegant, modern, and fun designs. Easy to edit, print, and share.',
};


export default async function CategoryPage() {
  const categoryName = 'Bridal Shower Invitations';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
      {
          question: "What information should I include on a bridal shower invitation?",
          answer: "You should include the name of the bride-to-be, the date, time, and address of the party, the host's name and contact information for RSVPs, and any gift registry details."
      },
      {
          question: "Can I print these invitations at home?",
          answer: "Yes. For the best look and feel, we recommend printing on heavy cardstock. After customizing your invitation in Google Docs, you can download it as a high-quality PDF, which is perfect for printing."
      },
      {
          question: "Can I send these invitations digitally to save on postage?",
          answer: "Absolutely. A great paperless option is to download your finished invitation as a JPEG image or PDF. You can then easily email it to your guests or send it via text or a messaging app."
      }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Bridal Shower Invitation Templates"
        pageDescription="Invite friends and family to celebrate the future bride with a beautiful invitation. Our free, customizable Google Docs templates make it easy to create the perfect invite for any bridal shower theme."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
