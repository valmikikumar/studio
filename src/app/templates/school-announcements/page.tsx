
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free School Announcement Templates for Google Docs',
    description: 'Share important news with your school community using our free, editable announcement templates for Google Docs. Perfect for events, meetings, and updates. Easy to customize and print.',
};


export default async function CategoryPage() {
  const categorySlug = 'school-announcements';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'School Announcements';

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Can I use these templates for any school event?",
      answer: "Yes! They are perfect for a wide range of events, including bake sales, book fairs, parent-teacher conferences, sports days, school concerts, and club meetings."
    },
    {
      question: "Are the images and graphics easy to change?",
      answer: "Absolutely. The graphics in the templates can be replaced. You can click on an image and choose \"Replace image\" to add your school's mascot, photos from past events, or other relevant pictures."
    },
    {
      question: "What is the best way to distribute the announcements?",
      answer: "You have multiple options. You can print the flyers and post them in high-traffic areas around the school. You can also download the announcement as a PDF and attach it to an email newsletter sent to parents, or post it on the school's website or social media pages."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free School Announcement Templates for Google Docs"
        pageDescription="Create eye-catching announcements for your school. Our free, easy-to-use flyer templates for Google Docs are perfect for PTO meetings, bake sales, school plays, and other events."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Effective Communication for a Stronger School Community</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Clear and timely communication is key to a vibrant and engaged school community. From announcing the next PTO meeting to promoting the annual school play or advertising a bake sale, announcements keep parents, students, and staff informed and involved. An announcement needs to be visually appealing to grab attention and must present the key information—what, when, where, and why—in a clear and concise way.
            </p>
            <p>
              Our free school announcement templates for Google Docs are designed to help you create professional-looking flyers in minutes. We offer a variety of fun, colorful, and school-themed designs that are perfect for any event. The templates are incredibly easy to edit. Just type in your event details, change colors to match your school's, and add your school logo. You can print them for posting around the school or download as a PDF to email to parents.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
