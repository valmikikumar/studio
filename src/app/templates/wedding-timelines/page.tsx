
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Day Timeline Templates for Google Docs',
    description: 'Keep your wedding day running smoothly with our free, editable timeline templates for Google Docs. Plan every moment from hair and makeup to the final dance. Perfect for sharing with vendors and your wedding party.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding Timelines';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Who should I share my wedding timeline with?",
      answer: "You should share the timeline with your partner, your parents, your entire wedding party, and all of your vendors (photographer, videographer, caterer, venue coordinator, DJ/band, hair and makeup artists, and transportation). This ensures everyone is working from the same schedule."
    },
    {
      question: "When should I create the timeline?",
      answer: "You can start a draft of your timeline early in the planning process, but you'll finalize it about a month before the wedding, once you have confirmed all your vendor arrival and departure times. You should send the final version to everyone about one to two weeks before the wedding."
    },
    {
      question: "Should I create different versions of the timeline?",
      answer: "It can be very helpful to create a few versions. For example, a detailed one for your vendors, and a more simplified, high-level version for your wedding party and parents that just highlights the key moments they need to be ready for."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Day Timeline Templates"
        pageDescription="Ensure your wedding day is flawless and stress-free. Our free timeline templates for Google Docs help you schedule every detail, keeping your vendors and wedding party perfectly in sync."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Blueprint for a Perfect Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Your wedding day is a whirlwind of happy moments, but ensuring everything happens on schedule requires a plan. A wedding day timeline is an incredibly detailed schedule that outlines the entire day, from the moment you wake up until the final farewell. It's an essential tool for you, your wedding party, and especially your vendors (like your photographer, caterer, and DJ). A clear timeline ensures that everyone knows where they need to be and when, which is the key to a relaxed, stress-free celebration where you can focus on enjoying every moment.
            </p>
            <p>
              Our free wedding day timeline templates for Google Docs provide a comprehensive framework for you to build your schedule. We've included all the key events you'll need to plan for, such as hair and makeup, getting-dressed photos, the first look, ceremony start time, and all the reception events. The templates are easy to edit, print, and share, making it simple to keep your entire wedding team on the same page.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
