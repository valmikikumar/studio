
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Planner Templates for Google Docs - Daily, Weekly, Monthly',
    description: 'Organize your life with our free, printable planner templates for Google Docs. Find daily, weekly, and monthly formats to manage your schedule, tasks, and goals. Easy to edit and customize.',
};


export default async function CategoryPage() {
  const categoryName = 'Planners';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Can I use these planners digitally on my tablet or computer?",
      answer: "Yes, they work wonderfully for digital planning. You can type directly into the Google Docs template, check off to-do list items, and keep your planner saved in your Google Drive to access from any device."
    },
    {
      question: "Are the planner templates dated?",
      answer: "Most of our templates are undated, which means you can use them year after year. You can easily fill in the dates yourself, giving you maximum flexibility."
    },
    {
      question: "Can I print the planners to use in a physical binder?",
      answer: "Absolutely. All of our planner templates are designed in standard paper sizes (like US Letter) and are perfect for printing. You can print out a week or a month at a time to use in your favorite binder or clipboard."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Planner Templates for Google Docs"
        pageDescription="Take control of your schedule and boost your productivity. Our free, beautifully designed planner templates help you organize your daily, weekly, and monthly goals. Printable and easy to use in Google Docs."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Plan Your Way to Productivity and Peace of Mind</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a fast-paced world, a planner is your personal command center. It's a space to declutter your mind, prioritize your tasks, and set clear intentions for your time. Using a planner helps you move from being reactive to proactive, giving you control over your schedule rather than letting your schedule control you. Whether you're managing work projects, academic deadlines, or personal appointments, a good planner is the key to reducing stress and achieving your goals.
            </p>
            <p>
              Our collection of free planner templates for Google Docs offers something for every planning style. Choose from daily planners with hour-by-hour schedules, weekly planners for a bird's-eye view of your week, or monthly planners for long-term goal setting. Each template is thoughtfully designed to be both functional and inspiring. They are easy to edit, print, and integrate into your daily routine.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
