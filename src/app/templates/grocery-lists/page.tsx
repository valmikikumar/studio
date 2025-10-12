
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Grocery List Templates for Google Docs & Sheets - Printable',
    description: 'Streamline your shopping with our free, printable grocery list templates for Google Docs and Sheets. Find categorized lists to help you shop smarter and faster. Easy to edit and use.',
};


export default async function CategoryPage() {
  const categoryName = 'Grocery Lists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Why use a categorized grocery list?",
      answer: "A categorized list is a game-changer! By grouping items by department (e.g., all produce together, all dairy together), you can move through the store logically without backtracking. This saves a significant amount of time and makes the shopping experience less chaotic."
    },
    {
      question: "Can I share this list with my family or roommates?",
      answer: "Yes! This is a great feature. You can share the Google Doc or Sheet with your partner, family, or roommates. Everyone can add items to the list from their own device, creating a single, collaborative shopping list."
    },
    {
      question: "Are the templates printable?",
      answer: "Absolutely. All our list templates are designed to be printer-friendly. If you prefer a physical list you can hold and cross off with a pen, just print it before you head to the store."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Grocery List Templates for Google Docs & Sheets"
        pageDescription="Shop smarter, not harder. Our free, organized grocery list templates help you remember everything you need and save time at the store. Printable and easy to customize in Google Docs or Sheets."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Ultimate Tool for Efficient Shopping</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              We've all been there: you get home from the grocery store only to realize you forgot the one thing you actually needed. A grocery list is the simple solution to this common frustration. It saves you time, money, and stress. By planning your shopping trip, you avoid impulse buys, reduce food waste, and eliminate the need for a second trip to the store. An organized list, especially one categorized by store aisle, can make your shopping trip incredibly efficient.
            </p>
            <p>
              Our free grocery list templates for Google Docs and Google Sheets are designed to help you do just that. We offer a variety of formats, including templates categorized by department (produce, dairy, meat, etc.) to help you navigate the store faster. They are perfect for weekly meal planning and keeping your pantry stocked. Use them digitally on your phone via the Google Docs/Sheets app or print them out to take with you.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
