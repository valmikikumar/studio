
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Save the Date Templates for Google Docs - Printable',
    description: 'Announce your wedding date with our beautiful, free Save the Date templates for Google Docs. Easy to customize with your photo and details. Printable and perfect for mailing.',
};


export default async function CategoryPage() {
  const categoryName = 'Save the Dates';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "When should we send out Save the Dates?",
      answer: "You should send out Save the Dates about 6 to 8 months before your wedding. If you're having a destination wedding or getting married on a holiday weekend, it's best to send them 9 to 12 months in advance to give guests extra time to plan."
    },
    {
      question: "Who should receive a Save the Date?",
      answer: "Everyone you plan on inviting to the wedding should receive a Save the Date. It's important to remember that if someone receives a Save the Date, they must also receive a formal wedding invitation later on."
    },
    {
      question: "How do I add our photo to a template?",
      answer: "It's easy. Our photo-based templates have a placeholder image. Just click it, select \"Replace image\" from the toolbar, and upload your favorite engagement picture from your computer."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Save the Date Templates"
        pageDescription="Let your guests know a celebration is on the way! Our free, easy-to-edit Save the Date templates for Google Docs are the perfect way to announce your big day in style."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
