
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Postcard Templates for Google Docs - Printable & Editable',
    description: 'Create and send personalized postcards with our free, editable templates for Google Docs. Perfect for travel, thank you notes, and announcements. Easy to customize and print.',
};


export default async function CategoryPage() {
  const categoryName = 'Postcards';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "How do I add my own photo?",
      answer: "The templates have a placeholder image on the front. Just click the image and use the \"Replace image\" option from the Google Docs toolbar to upload your own picture from your computer or Google Photos."
    },
    {
      question: "What's the best way to print the postcards?",
      answer: "For authentic-feeling postcards, you should print them on heavy cardstock. Download your finished design as a PDF. Many print shops can print double-sided on cardstock, or you can print the front and back on separate sheets and glue them together."
    },
    {
      question: "Are the templates the correct size for mailing?",
      answer: "Our templates are designed using standard postcard sizes (like 4x6 inches). However, we always recommend checking the latest size and thickness requirements with your local postal service (like USPS) before mailing to ensure you use the correct postage."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Postcard Templates for Google Docs"
        pageDescription="Send a personal touch. Our free postcard templates for Google Docs make it easy to create custom cards for any occasion. Add your own photo, write a message, and print or share digitally."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">A Simple, Heartfelt Way to Connect</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In an age of emails and text messages, receiving a physical postcard in the mail feels extra special. It’s a simple, personal way to share a memory from your travels, send a quick thank you, or announce a special event like a new home. A postcard combines a beautiful image with a short, heartfelt message, creating a small but meaningful connection with friends and family.
            </p>
            <p>
              Our free postcard templates for Google Docs let you become a postcard designer. The templates are set up in standard postcard dimensions with a front and back layout. You can easily add your own favorite photo to the front, and then type your message and the recipient's address on the back. It's a fun, creative, and inexpensive way to create your own unique stationery.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
