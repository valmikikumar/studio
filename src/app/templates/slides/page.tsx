
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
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

  const faqItems = [
    {
      question: "How do I use a Google Slides template?",
      answer: "It's simple. Click the template you want to use, and when it opens, click the \"Use template\" button in the top-right corner. This will create a copy of the presentation in your own Google Drive, ready for you to edit."
    },
    {
      question: "Can I change the colors and add my logo?",
      answer: "Yes. You can edit the master slides to change the theme colors, fonts, and add your logo to every slide consistently. Go to \"View\" > \"Theme builder\" (or \"Master\") to access and edit the master layouts."
    },
    {
      question: "Can I add charts and diagrams to my presentation?",
      answer: "Absolutely. Google Slides has built-in tools for creating charts, diagrams, and tables. Many of our templates also come with pre-designed infographic slides that you can easily adapt with your own data."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Google Slides Templates"
        pageDescription="Create presentations that captivate and persuade. Our collection of free Google Slides templates offers a wide range of professional designs to make your message shine."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
