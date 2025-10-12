
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Mind Map Templates for Google Docs - Brainstorm & Organize Ideas',
    description: 'Unleash your creativity with our free mind map templates for Google Docs. Perfect for brainstorming, project planning, and note-taking. Visually organize your ideas with ease.',
};


export default async function CategoryPage() {
  const categoryName = 'Mind Maps';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I edit the mind map in Google Docs?",
      answer: "Our templates use the Google Docs drawing tool. After making a copy, simply double-click the drawing area to open the editor. From there, you can edit text in the shapes, add new shapes and lines, and change colors to customize your map."
    },
    {
      question: "Is this suitable for collaborative brainstorming?",
      answer: "Yes! One of the best features is that you can share your Google Doc with your team. Everyone can access the drawing editor to add their ideas to the mind map in real-time, making it a fantastic tool for group brainstorming sessions."
    },
    {
      question: "Can I insert images or links into my mind map?",
      answer: "While the Google Docs drawing tool is more basic than dedicated mind mapping software, you can insert images and basic shapes. For links, you can add them to the text within the shapes or in the main body of the document outside the drawing itself."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Mind Map Templates for Google Docs"
        pageDescription="Visually connect your thoughts and brainstorm more effectively. Our free mind map templates for Google Docs provide a simple, powerful way to organize ideas, plan projects, and foster creativity."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Unlock Your Brain's Potential</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Mind mapping is a highly effective technique for capturing and organizing information. Unlike linear note-taking, a mind map allows you to brainstorm organically, starting with a central idea and branching out into related concepts. This visual approach mirrors how our brains naturally work, making it easier to see connections, generate new ideas, and retain information. It's an invaluable tool for students, writers, project managers, and anyone looking to bring structure to their creative process.
            </p>
            <p>
              Our free mind map templates for Google Docs give you the framework to start mapping right away. Using the built-in drawing tools in Google Docs, our templates provide a central topic and connecting branches that you can easily edit, color-code, and expand. Whether you're outlining an essay, planning a new business venture, or studying for an exam, our templates provide a simple, accessible way to harness the power of visual thinking.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
