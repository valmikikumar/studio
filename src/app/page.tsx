import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import TrendingTemplates from '@/components/trending-templates';
import { categories, templates } from '@/lib/data';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 font-headline">Trending Templates</h2>
        <TrendingTemplates />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24">
            <CategorySidebar categories={categories} />
          </div>
        </aside>

        <main className="lg:col-span-3">
          <TemplateGrid templates={templates} />
        </main>
      </div>
      
      <section className="mt-20 py-12 bg-accent rounded-lg">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 font-headline">Unlock Your Creativity</h2>
            <p className="max-w-3xl mx-auto text-muted-foreground text-lg">
                Find the perfect starting point for your next project. Our professionally designed templates for Google Docs, Slides, and Sheets are here to save you time and elevate your work.
            </p>
        </div>
      </section>
    </div>
  );
}
