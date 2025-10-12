
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Newsletter Templates for Google Docs - Business, School & More',
    description: 'Engage your audience with our free, professional newsletter templates for Google Docs. Perfect for businesses, schools, clubs, and classrooms. Easy to edit, print, and share.',
};


export default async function CategoryPage() {
  const categoryName = 'Newsletters';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "Can I use these templates for email newsletters?",
      answer: "Yes. After you finish designing your newsletter in Google Docs, you can download it as a PDF and attach it to an email. For embedding directly into an email body, it's best to copy and paste the content, but be aware that formatting might vary slightly across different email clients."
    },
    {
      question: "How do I change the images in the template?",
      answer: "It's easy! Just click on a placeholder image in the template. Then, from the toolbar, select \"Replace image\" and choose to upload a photo from your computer. You can then crop and adjust the image as needed."
    },
    {
      question: "Are these templates suitable for classroom and school newsletters?",
      answer: "Absolutely! We have many designs that are perfect for school and classroom settings. They're a great way for teachers to keep parents updated on class activities, upcoming events, and student achievements."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Newsletter Templates for Google Docs"
        pageDescription="Keep your community informed and engaged. Our stylish and easy-to-use newsletter templates for Google Docs are perfect for sharing updates, news, and stories. Free, customizable, and ready to print or email."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Connecting Your Community, One Story at a Time</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A newsletter is a fantastic way to build and maintain a connection with your audience. Whether you're a business communicating with customers, a teacher updating parents, or a club leader sharing news with members, a newsletter keeps everyone in the loop. It's a platform to share important announcements, celebrate achievements, and tell compelling stories that strengthen your community and reinforce your message.
            </p>
            <p>
              Designing a newsletter that is both informative and visually appealing can be a challenge. Our free newsletter templates for Google Docs solve this problem. We offer a variety of layouts with professional designs that include columns, image placeholders, and stylish headers. Simply choose a template, add your content, and you'll have a publication-quality newsletter ready to share, without needing any design experience.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
