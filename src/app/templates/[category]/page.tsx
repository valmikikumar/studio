

import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';
import { getTemplates } from '@/services/templateService';
import type { Template } from '@/lib/types';


export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const categorySlug = params.category;
  const category = categories.flatMap(c => c.children || c).find(c => c.name.toLowerCase().replace(/ /g, '-') === categorySlug);
  const categoryName = category ? category.name : "Templates";

  return {
    title: `Free ${categoryName} Templates for Google Docs`,
    description: `Download free, professional ${categoryName} templates for Google Docs. Fully editable, printable, and easy to use.`,
  };
}


export default async function CategoryPage({ params }: { params: { category: string } }) {
  const allTemplates = await getTemplates();

  const categoryNameFromSlug = params.category.replace(/-/g, ' ');

  const categoryTemplates = allTemplates.filter(t => 
    t.category.toLowerCase().replace(/ /g, ' ') === categoryNameFromSlug
  );

  if (!categoryTemplates) {
    notFound();
  }

  // This part is tricky without a proper data source for category descriptions.
  // We will use a generic description for now.
  const categoryName = categoryTemplates.length > 0 ? categoryTemplates[0].category : "Templates";
  
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free {categoryName} Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Find the perfect template for your needs. Our collection of free, customizable, and printable templates for Google Docs, Sheets, and Slides is here to help you create professional documents with ease.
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
          <h2 className="text-3xl font-bold mb-4">High-Quality Templates for Every Need</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Our extensive library offers a wide range of templates to suit any project, big or small. Each design is crafted by professionals to ensure a polished, high-quality result.
            </p>
            <p>
              All our templates are fully editable in Google Docs, Sheets, or Slides. You have complete creative freedom to modify colors, fonts, and layouts to perfectly match your brand's identity or personal style. The collaborative nature of Google Docs also means you can work with your team in real-time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

