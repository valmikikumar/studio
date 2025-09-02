
import CategorySidebar from '@/components/category-sidebar';
import { categories } from '@/lib/data';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Metadata } from 'next';
import type { Category } from '@/lib/types';

export const metadata: Metadata = {
  title: 'All Template Categories - Free Google Docs Templates',
  description: 'Browse all categories of free, editable, and printable templates for Google Docs, Sheets, and Slides. Find the perfect template for your business, personal, or educational needs.',
};

function CategoryCard({ category }: { category: Category }) {
    const linkPath = category.name.toLowerCase().replace(/ /g, '-').replace(/’/g, '');
    return (
        <Link href={`/templates/${linkPath}`} className="block p-6 border rounded-lg hover:shadow-lg transition-shadow bg-card">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{category.name}</h3>
                <Badge variant="secondary">{category.count}</Badge>
            </div>
             {category.children && category.children.length > 0 && (
                <div className="mt-4 text-sm text-muted-foreground space-y-1">
                    {category.children.slice(0, 3).map(child => (
                        <p key={child.id}>{child.name}</p>
                    ))}
                    {category.children.length > 3 && <p>...and more</p>}
                </div>
            )}
        </Link>
    );
}

export default function TemplatesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">All Template Categories</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
          Explore our extensive collection of templates organized by category. Whether for business, education, or personal use, find the perfect design to get started quickly.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <div className="space-y-8">
            {categories.map((category) => (
                <div key={category.id}>
                    <h2 className="text-2xl font-bold mb-4">{category.name}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {category.children?.map(childCategory => (
                            <CategoryCard key={childCategory.id} category={childCategory} />
                        ))}
                    </div>
                </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
