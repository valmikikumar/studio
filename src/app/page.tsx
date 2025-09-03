
"use client";
import { useEffect, useState } from 'react';
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import type { Template } from '@/lib/types';
import TemplateFilters from '@/components/template-filters';
import MobileCategoryNav from '@/components/mobile-category-nav';
import { getTemplates } from '@/services/templateService';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [allTemplates, setAllTemplates] = useState<Template[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const templatesFromDb = await getTemplates();
        setAllTemplates(templatesFromDb);
        setFilteredTemplates(templatesFromDb);
      } catch (error) {
        console.error("Failed to fetch templates:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
          Find free, editable, and printable templates for Google Docs, Sheets, and Slides. The most comprehensive online collection of templates, you can download, share and edit them for your own use.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <div className="lg:hidden mb-6">
              <MobileCategoryNav categories={categories} />
          </div>
          <TemplateFilters
            templates={allTemplates}
            onFilterChange={setFilteredTemplates}
          />
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-[400px] w-full" />
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                </div>
              ))}
            </div>
          ) : (
            <TemplateGrid templates={filteredTemplates} />
          )}
        </main>
      </div>

      <section className="mt-16 text-left space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Use editable free templates for business, educational and personal use.</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Though this site has an enormous library of ready-made templates, it is not always easy to choose the right one that will best suit your personal or business needs. Firstly, Google Docs templates are fully editable, so you can easily change the text, and formatting, and add your own images, logos, and branding.
            </p>
            <p>
              Also, there are templates in our collection that will save you time and money, since they are completely free. If you can't afford a professional designer, our pre-made designs are a great way to create a high-quality document.
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">An ever-growing library of ready-made designs.</h2>
          <p className="text-muted-foreground">
            We understand that a great number of our free templates are created for personal use, such as planners and trackers, but we also have a massive collection of business-oriented designs. They range from project management and business correspondence to marketing and company announcements. We also have plenty of templates designed by professionals that can serve different business purposes.
          </p>
        </div>
         <div>
          <h2 className="text-2xl font-bold mb-4">How can Google Templates help a business?</h2>
          <p className="text-muted-foreground">
           If you own a startup that is looking for corporate style templates without writing one from scratch, then you will find a great variety of options. You can use our pre-made templates as a base and change the details to better suit your company.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Why is free Google Docs more convenient than graphic editors?</h2>
          <p className="text-muted-foreground">
            Using google docs online is a great way to make special edits to your docs and templates. Additionally, the ease of use of our templates and the online editor makes them a clear winner. All of this can be a significant factor in the budget of young startups or educational projects. It is a win-win because Google Docs is free and our designs are ready-made payments.
          </p>
        </div>
      </section>
    </div>
  );
}
