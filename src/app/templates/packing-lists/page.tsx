
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Packing List Templates for Google Docs & Sheets - Printable',
    description: 'Never forget an essential item again with our free, printable packing list templates for Google Docs & Sheets. Find categorized lists for any type of vacation or trip.',
};


export default async function CategoryPage() {
  const categoryName = 'Packing Lists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Why are the lists categorized?",
      answer: "Categorized lists make packing much more efficient. Instead of running all over your house, you can focus on one area at a time (e.g., gather all your clothes, then all your toiletries). This helps ensure you don't miss anything."
    },
    {
      question: "Can I customize the categories and items?",
      answer: "Yes, completely. Our lists are just a starting point. You can add, remove, or rename any category or item to create a packing list that is perfect for your trip, whether it's a beach vacation, a business conference, or a hiking adventure."
    },
    {
      question: "Which is better for a packing list: Google Docs or Google Sheets?",
      answer: "Both are great options. Google Sheets is excellent for its checkbox functionality and easy-to-sort columns. Google Docs offers more flexibility in design and is great for simple, printable lists."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Packing List Templates for Google Docs & Sheets"
        pageDescription="Pack smarter and travel lighter. Our free, comprehensive packing list templates help you organize everything you need for your next trip, ensuring you don't leave anything important behind."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Secret to Stress-Free Packing</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The excitement of an upcoming trip can quickly turn into last-minute packing panic. A packing list is a traveler's best friend, transforming a chaotic scramble into an organized, stress-free process. By creating a list of everything you need, you can pack methodically, avoid overpacking, and gain the peace of mind that comes from knowing you haven't forgotten your toothbrush, your passport, or your phone charger.
            </p>
            <p>
              Our free packing list templates for Google Docs and Google Sheets are designed to get you organized. We offer categorized lists that group items together—like clothing, toiletries, and electronics—so you can pack efficiently. The templates are fully editable, so you can tailor them to your specific destination and travel style. Use them on your computer, collaborate on a shared list with a travel partner, or print them out for the satisfaction of checking items off by hand.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
