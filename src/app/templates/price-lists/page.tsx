
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Price List Templates for Google Sheets & Docs',
    description: 'Present your products and services clearly with our free price list templates for Google Sheets and Docs. Easy to customize and print. Perfect for small businesses, consultants, and service providers.',
};


export default async function CategoryPage() {
  const categoryName = 'Price Lists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Which format is better: Google Sheets or Google Docs?",
      answer: "Google Sheets is generally better for creating structured, table-based price lists, especially if you have a lot of items. It's very easy to update prices. Google Docs is great if you want to include more descriptive text, images, and a more creative layout alongside your pricing."
    },
    {
      question: "Can I include images of my products?",
      answer: "Yes. Both Google Docs and Google Sheets allow you to insert images. This is a great way to create a visual catalog and make your price list more engaging for customers."
    },
    {
      question: "How can I share my price list with customers?",
      answer: "The most professional way is to download your finished price list as a PDF. You can do this by going to \"File\" > \"Download\" > \"PDF Document\". You can then email the PDF to clients or link to it on your website."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Price List Templates for Google Sheets & Docs"
        pageDescription="Create clear and professional price lists for your products or services. Our free, customizable templates for Google Sheets and Docs make it easy to showcase your offerings and pricing to your customers."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Clarity and Transparency in Your Pricing</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A clear and easy-to-understand price list is essential for any business. It provides transparency for your customers, helping them make informed purchasing decisions without confusion. Whether you're a photographer, a consultant, a cafe owner, or an e-commerce business, a professional price list builds trust and can be a powerful sales tool. It organizes your offerings neatly, making it simple for clients to see the value you provide at a glance.
            </p>
            <p>
              Our free price list templates for Google Sheets and Google Docs offer a simple and effective way to create polished pricing documents. Google Sheets is ideal for creating structured lists with easy-to-update prices, while Google Docs offers more flexibility for descriptive, brochure-style price lists. Each template is fully customizable, allowing you to add your logo, match your brand colors, and clearly detail your products or services.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
