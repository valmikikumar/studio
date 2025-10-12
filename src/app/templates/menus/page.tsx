
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Menu Templates for Google Docs - Restaurant, Cafe, Event & More',
    description: 'Design a delicious-looking menu with our free, professional templates for Google Docs. Perfect for restaurants, cafes, food trucks, events, and parties. Easily editable and printable.',
};


export default async function CategoryPage() {
  const categoryName = 'Menus';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Can I add my restaurant's logo and change the colors?",
      answer: "Yes, of course. Our templates are 100% customizable. You can easily insert your logo, change the color scheme to match your brand's aesthetic, and choose fonts that reflect your restaurant's style."
    },
    {
      question: "Are these templates suitable for a special event or party?",
      answer: "Absolutely! These templates are perfect for creating menus for weddings, dinner parties, holiday feasts, or any other special event. You can quickly create a beautiful, custom menu to impress your guests."
    },
    {
      question: "What is the best way to print the menus?",
      answer: "For durability, especially in a restaurant setting, we recommend printing on heavy cardstock and consider laminating the menus. You can download your finished design as a high-quality PDF from Google Docs and take it to a professional printer for the best results."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Menu Templates for Google Docs"
        pageDescription="Showcase your culinary creations with our stylish and easy-to-edit menu templates. Whether for a restaurant, a special event, or a party, our free Google Docs templates make it simple to create a menu that whets the appetite."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Designing a Menu That Sells</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A menu is one of the most important marketing tools for any food establishment. It's the first thing your customers will look at, and its design can heavily influence their choices and overall impression of your business. A well-designed menu is more than just a list of items and prices; it's a reflection of your brand's personality. It should be easy to read, visually appealing, and organized in a way that guides customers toward your most profitable or signature dishes.
            </p>
            <p>
              Creating a professional menu doesn't have to be expensive or difficult. Our free menu templates for Google Docs give you a fantastic starting point. We offer a wide range of designs to suit any type of cuisine or establishment, from elegant fine dining restaurants to quirky, casual cafes. Each template is thoughtfully designed with clear sections for appetizers, main courses, desserts, and drinks, and they are incredibly easy to customize with your own items, descriptions, and pricing.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
