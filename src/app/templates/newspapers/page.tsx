
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Newspaper Templates for Google Docs - School & Classroom',
    description: 'Create authentic-looking newspapers with our free, editable templates for Google Docs. Perfect for school projects, classroom activities, and fun events. Easy to customize and print.',
};


export default async function CategoryPage() {
  const categoryName = 'Newspapers';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Are these templates good for a school project?",
      answer: "They are perfect for school projects! Students can use them for history assignments (creating a paper from a specific time period), language arts (writing their own news stories), or group projects. They make learning interactive and fun."
    },
    {
      question: "How do I add my own articles and pictures?",
      answer: "The templates are set up with placeholder text and images. Simply click on the text to replace it with your own writing. To replace an image, click on it and select \"Replace image\" from the toolbar to upload your own picture."
    },
    {
      question: "Can I change the name of the newspaper?",
      answer: "Of course. The newspaper title (the masthead) is a fully editable text box. You can change it to anything you like, such as \"The Smith Family Times\" or \"Lincoln Elementary News.\""
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Newspaper Templates for Google Docs"
        pageDescription="Extra! Extra! Create your own custom newspaper with our fun and easy-to-use templates. Perfect for school projects, family announcements, or themed party invitations. Fully editable in Google Docs."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Tell Your Story, Newspaper Style</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              There's something special about the classic look of a newspaper. It's a format that conveys importance and tells a story in a unique, structured way. Creating a newspaper is a fantastic project for students learning about journalism and layout design, and it's also a wonderfully creative way to make a special announcement, create a party invitation, or celebrate a milestone like a birthday or anniversary.
            </p>
            <p>
              Our free newspaper templates for Google Docs make it incredibly easy to become your own editor-in-chief. We've designed a variety of classic newspaper layouts, complete with headlines, columns, and placeholders for images. All you have to do is write your articles and add your photos. The templates handle the complex formatting, so you can focus on creating fun and engaging content for your very own publication.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
