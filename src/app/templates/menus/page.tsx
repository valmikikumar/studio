
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free Menu Templates for Google Docs - Restaurant, Cafe, Event & More',
    description: 'Design a delicious-looking menu with our free, professional templates for Google Docs. Perfect for restaurants, cafes, food trucks, events, and parties. Easily editable and printable.',
};


export default function CategoryPage() {
  const categoryName = 'Menus';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Menu Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md-mx-0">
            Showcase your culinary creations with our stylish and easy-to-edit menu templates. Whether for a restaurant, a special event, or a party, our free Google Docs templates make it simple to create a menu that whets the appetite.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <TemplateGrid templates={categoryTemplates} />
        </main>
      </div>

       <section className="mt-16 text-left space-y-12">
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I add my restaurant's logo and change the colors?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, of course. Our templates are 100% customizable. You can easily insert your logo, change the color scheme to match your brand's aesthetic, and choose fonts that reflect your restaurant's style.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are these templates suitable for a special event or party?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely! These templates are perfect for creating menus for weddings, dinner parties, holiday feasts, or any other special event. You can quickly create a beautiful, custom menu to impress your guests.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">What is the best way to print the menus?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For durability, especially in a restaurant setting, we recommend printing on heavy cardstock and consider laminating the menus. You can download your finished design as a high-quality PDF from Google Docs and take it to a professional printer for the best results.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
