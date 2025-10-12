
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Notes Templates for Google Docs - Cornell, Meeting, Study & More',
    description: 'Organize your thoughts with our free notes templates for Google Docs. Find printable formats for meeting minutes, study notes, Cornell notes, and daily planning. Easy to use and customize.',
};


export default async function CategoryPage() {
  const categoryName = 'Notes';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "What is the Cornell Note-Taking System?",
      answer: "The Cornell method is a note-taking system that divides a single page into three sections: a main right column for in-class notes, a smaller left column for questions or keywords, and a summary section at the bottom. Our Cornell notes template has this layout pre-built for you, making it easy to apply this effective study technique."
    },
    {
      question: "Can I use these templates for digital note-taking?",
      answer: "Yes, they are perfect for digital use. You can type directly into the Google Docs template on your laptop or tablet during a meeting or class. The document is saved automatically to your Google Drive, so you can access your notes from any device."
    },
    {
      question: "Are these templates printable?",
      answer: "Absolutely. If you prefer taking notes by hand, you can print any of our templates to use as a physical worksheet. They are designed in standard paper sizes for easy printing."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Notes Templates for Google Docs"
        pageDescription="Capture, organize, and review your ideas more effectively. Our free note-taking templates for Google Docs provide structured layouts for meetings, classes, and brainstorming sessions."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Structure for Smarter Note-Taking</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Effective note-taking is a skill that enhances learning, boosts productivity, and ensures important information isn't forgotten. However, a blank page can often lead to disorganized, hard-to-decipher notes. A structured template provides a framework that guides you to capture information in a logical, clear, and reviewable format. Whether you're in a fast-paced meeting, a dense lecture, or a creative brainstorming session, the right template can transform your notes from a simple transcript into a powerful tool for action and recall.
            </p>
            <p>
              Our collection of free notes templates for Google Docs offers a variety of proven formats to suit your needs. We have templates for meeting minutes that include sections for attendees, agenda items, and action points. For students, we offer formats like the Cornell Note-Taking System, which is scientifically designed to improve retention and study efficiency. By using a template, you can focus on the content, knowing the structure is already optimized for clarity and effectiveness.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
