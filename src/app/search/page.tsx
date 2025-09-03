
"use client";

import { useSearchParams } from 'next/navigation';
import { getTemplates } from '@/services/templateService';
import TemplateGrid from '@/components/template-grid';
import { Suspense, useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Template } from '@/lib/types';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAndFilterTemplates = async () => {
      setIsLoading(true);
      if (!query) {
        setFilteredTemplates([]);
        setIsLoading(false);
        return;
      }
      try {
        const allTemplates = await getTemplates();
        const results = allTemplates.filter(template =>
          template.title.toLowerCase().includes(query.toLowerCase()) ||
          template.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
          template.category.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredTemplates(results);
      } catch (error) {
        console.error("Failed to fetch search results:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAndFilterTemplates();
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">
          Search Results for "{query}"
        </h1>
        <p className="text-muted-foreground">
          {isLoading ? 'Searching...' : `${filteredTemplates.length} templates found.`}
        </p>
      </section>

      {isLoading ? (
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="space-y-2">
                <Skeleton className="h-[400px] w-full" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
            </div>
            ))}
        </div>
      ) : filteredTemplates.length > 0 ? (
        <TemplateGrid templates={filteredTemplates} />
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No templates found for your search.</p>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResults />
        </Suspense>
    )
}
