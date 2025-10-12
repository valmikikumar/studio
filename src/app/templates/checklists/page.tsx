
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Checklist Templates for Google Docs & Sheets - Printable',
    description: 'Get organized with our free, printable checklist templates for Google Docs & Sheets. Find to-do lists, task lists, and checklists for any project. Easy to customize and use.',
};


export default async function CategoryPage() {
  const categoryName = 'Checklists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
      {
          question: "Should I use Google Docs or Google Sheets for my checklist?",
          answer: "It depends on your needs. Google Sheets is great for managing longer task lists, as you can easily sort, filter, and add more rows. Google Docs is perfect for creating simple, nicely formatted checklists that are easy to print and use physically."
      },
      {
          question: "How do the checkboxes work?",
          answer: "In Google Docs, we use the interactive checkbox feature. You can just click the box to check it off. In Google Sheets, you can use the same feature or simply type an \"x\" or other character in the checkbox column to mark a task as complete."
      },
      {
          question: "Can I share my checklist with others?",
          answer: "Yes. Because the templates are in Google's ecosystem, you can easily share your checklist with family members for a grocery list or with colleagues for a team project. Everyone can see the progress and check off items in real-time."
      }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Checklist Templates for Google Docs & Sheets"
        pageDescription="Stay on track and get things done. Our simple and effective checklist templates are perfect for managing tasks, projects, and daily to-do lists. Free, printable, and easy to use in Google Docs or Sheets."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Simple Satisfaction of Checking It Off</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A checklist is one of the most simple yet powerful productivity tools. It helps you break down large projects into manageable tasks, ensures you don't forget important steps, and provides a clear sense of progress and accomplishment. The act of checking an item off a list is psychologically satisfying and motivates you to keep going. From daily to-do lists and project task lists to packing lists and cleaning schedules, checklists bring order to chaos.
            </p>
            <p>
              Our free checklist templates for Google Docs and Google Sheets are designed for clarity and simplicity. We provide clean, organized formats with checkboxes that are easy to use. Google Sheets is excellent for longer, more complex lists, while Google Docs offers great printable formats. Choose a template, customize it with your tasks, and start experiencing the productivity and peace of mind that comes with being well-organized.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
