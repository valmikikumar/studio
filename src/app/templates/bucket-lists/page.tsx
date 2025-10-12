
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Bucket List Templates for Google Docs - Printable & Editable',
    description: 'Dream big and plan your adventures with our free, printable bucket list templates for Google Docs. Perfect for travel, seasonal goals, and life aspirations. Easy to customize and check off.',
};


export default async function CategoryPage() {
  const categoryName = 'Bucket Lists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
      {
          question: "Can I add my own images to the bucket list?",
          answer: "Yes! We encourage it. Add photos that inspire you—pictures of destinations you want to visit, or images that represent goals you want to achieve. It makes the list more personal and motivating."
      },
      {
          question: "Are these templates printable?",
          answer: "Absolutely. Our bucket list templates are designed to be printed. You can post your list on your wall or keep it in a journal as a constant source of inspiration and a reminder of your goals."
      },
      {
          question: "Can I share my bucket list with friends or family?",
          answer: "Yes, that's a great idea! Sharing your bucket list can be a fun way to find friends with similar goals or to create a shared \"couple's bucket list\" or \"family adventure list.\" Since it's a Google Doc, you can easily share the link with others."
      }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Bucket List Templates for Google Docs"
        pageDescription="List your dreams, goals, and all the things you want to accomplish. Our fun and inspiring bucket list templates are free, easy to edit in Google Docs, and perfect for turning your dreams into a plan."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Inspire Your Next Adventure</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A bucket list is more than just a to-do list; it's a collection of your dreams, aspirations, and the experiences you want to have in your lifetime. It's a source of inspiration that encourages you to live life to the fullest and pursue your passions. Whether it's traveling the world, learning a new skill, or achieving personal goals, writing down your desires is the first step toward making them happen. A bucket list helps you focus on what's truly important to you and motivates you to step out of your comfort zone.
            </p>
            <p>
              Our free bucket list templates for Google Docs are designed to make this process fun and creative. We offer a variety of stylish and inspiring designs, from travel-themed lists to seasonal checklists. Each template provides a beautiful backdrop for your dreams, with checkboxes that give you the satisfaction of tracking your progress. Simply choose a design you love, fill it with your goals, and start your journey of a lifetime.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
