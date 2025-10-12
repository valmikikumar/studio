
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Checklist Templates for Google Sheets & Docs',
    description: 'Stay organized and stress-free while planning your wedding with our free, comprehensive checklist templates for Google Sheets & Docs. Track tasks, deadlines, and budget.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding Checklists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Which is better for a wedding checklist: Google Sheets or Google Docs?",
      answer: "We highly recommend Google Sheets. Its spreadsheet format is perfect for a task list. You can sort by due date, track your budget, and use the interactive checkboxes. A Google Doc is a good option for a simpler, printable list."
    },
    {
      question: "Can I customize the checklist?",
      answer: "Yes, completely. Our checklist is a comprehensive guide, but every wedding is unique. You can add, delete, or modify any task to fit your specific plans and timeline."
    },
    {
      question: "Can I share this with my partner or wedding planner?",
      answer: "Absolutely. That's a key benefit of using Google's platform. You can share the checklist with your fiancé, family members, or wedding planner so everyone can stay updated on the progress and collaborate on the planning process in real-time."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Checklist Templates"
        pageDescription="Plan your perfect day without the stress. Our ultimate wedding planning checklist, available for Google Sheets and Docs, helps you track every task from \"I do\" to the honeymoon."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Your Roadmap to "I Do"</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Planning a wedding is an exciting journey, but it involves managing countless details and deadlines. A comprehensive wedding checklist is the most essential tool for any engaged couple. It breaks down the entire process into manageable tasks, organized by a timeline, so you know exactly what needs to be done and when. From booking a venue and hiring a photographer 12 months out, to sending invitations and finalizing your guest list, a checklist ensures that no detail, big or small, is overlooked.
            </p>
            <p>
              Our free wedding checklist templates for Google Sheets and Docs are designed to be your ultimate planning companion. We've created a detailed, timeline-based list of tasks that covers everything you need to think about. Our Google Sheets templates are especially powerful, with interactive checkboxes and columns for due dates, budget, and notes. Stay organized, reduce your stress, and enjoy the process of planning your dream wedding.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
