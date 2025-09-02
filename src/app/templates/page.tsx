
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Templates - Free Google Docs Templates',
  description: 'Browse all of our free, editable, and printable templates for Google Docs, Sheets, and Slides. Find the perfect template for your business, personal, or educational needs.',
};

export default function TemplatesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">All Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
          Explore our extensive collection of free templates. Whether for business, education, or personal use, find the perfect design to get started quickly.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <TemplateGrid templates={templates} />
        </main>
      </div>
    </div>
  );
}
