
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Ceremony Script Templates for Google Docs',
    description: 'Craft the perfect wedding ceremony with our free, editable script templates for Google Docs. Find formats for traditional, modern, and non-religious ceremonies. Easy to customize for your special day.',
};


export default async function CategoryPage() {
  const categoryName = 'Ceremony Scripts';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
      {
          question: "Who should use a ceremony script template?",
          answer: "These templates are perfect for couples who are writing their own ceremony, especially if a friend or family member is acting as the officiant. They are also a great tool for couples to use with a professional officiant to outline their preferences and desired flow for the service."
      },
      {
          question: "Can I customize the script to include our own vows?",
          answer: "Absolutely. The templates have placeholders for vows, and we strongly encourage you to replace them with your own personal promises to each other. This is the most personal part of the ceremony."
      },
      {
          question: "Can we add our own readings or rituals?",
          answer: "Yes. The templates are fully editable. You can easily add sections for special poems, readings by family members, or unity rituals like a sand ceremony or candle lighting."
      }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Ceremony Script Templates"
        pageDescription="Create a personal and memorable wedding ceremony. Our free script templates for Google Docs provide a complete framework that you can customize to tell your unique love story."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Heart of Your Wedding Day</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The wedding ceremony is the most meaningful part of your special day. It's the moment you publicly declare your love and commitment to each other. While many couples rely on their officiant to lead the ceremony, creating your own script allows you to personalize this pivotal moment, making it a true reflection of your relationship and values. A script ensures the ceremony flows smoothly and includes all the elements that are important to you, from your vows to special readings.
            </p>
            <p>
              Our free wedding ceremony script templates for Google Docs provide a complete, structured outline to help you get started. We offer templates for different styles, including traditional, modern, and non-religious ceremonies. They include all the key components: the processional, opening remarks, readings, exchange of vows and rings, the pronouncement, and the recessional. Use them as a starting point to build a ceremony that is uniquely and beautifully yours.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
