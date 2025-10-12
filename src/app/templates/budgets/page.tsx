
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Budget Templates for Google Docs & Sheets - Easy & Printable',
    description: 'Take control of your finances with our free, easy-to-use budget templates for Google Docs and Sheets. Track income, expenses, and savings. Perfect for personal, family, and business budgets.',
};


export default async function CategoryPage() {
  const categoryName = 'Budgets';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
      {
          question: "Which is better for budgeting: Google Docs or Google Sheets?",
          answer: "For most budgeting purposes, Google Sheets is the superior choice. Its spreadsheet format is perfect for calculations, formulas, and creating charts to visualize your spending. Our Google Sheets templates come with pre-built formulas to automatically calculate totals for you. Google Docs can be useful for simpler, list-based budgets."
      },
      {
          question: "How do I customize a budget template?",
          answer: "Once you make a copy of the template in your Google Drive, it's fully yours to edit. You can change category names (e.g., from \"Groceries\" to \"Food & Dining\"), add new rows for specific expenses, and adjust the color scheme to your liking."
      },
      {
          question: "Can I share my budget with a partner or family member?",
          answer: "Yes! That's a huge advantage of using Google's platform. You can use the \"Share\" button to give your partner or family members access to view or edit the budget worksheet, making it easy to manage household finances together in real-time."
      }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Budget Templates for Google Docs & Sheets"
        pageDescription="Achieve your financial goals with our versatile and user-friendly budget templates. Designed for Google Docs and Sheets, our free templates make it simple to track your spending, manage your savings, and take control of your financial future."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Master Your Money with Smart Budgeting</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Financial empowerment begins with a clear understanding of where your money is going. A budget is the most powerful tool for gaining this clarity, transforming financial chaos into an organized plan. It allows you to track your income and expenses, identify spending habits, and make informed decisions that align with your long-term goals. Whether you're saving for a down payment, paying off debt, or simply aiming for financial stability, a well-maintained budget is your roadmap to success.
            </p>
            <p>
              Our free budget templates for Google Docs and Sheets are designed to simplify the process. We offer a variety of formats, from simple monthly budgets to detailed expense trackers, all created to be intuitive and easy to use. No complex software or financial expertise required. Just choose a template, link it to your Google account, and start your journey toward financial wellness.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
