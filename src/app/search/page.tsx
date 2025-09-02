
"use client";

import { useSearchParams } from 'next/navigation';
import { templates } from '@/lib/data';
import TemplateGrid from '@/components/template-grid';
import { Suspense } from 'react';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  
  const filteredTemplates = templates.filter(template =>
    template.title.toLowerCase().includes(query?.toLowerCase() || '') ||
    template.tags.some(tag => tag.toLowerCase().includes(query?.toLowerCase() || '')) ||
    template.category.toLowerCase().includes(query?.toLowerCase() || '')
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">
          Search Results for "{query}"
        </h1>
        <p className="text-muted-foreground">
          {filteredTemplates.length} templates found.
        </p>
      </section>

      {filteredTemplates.length > 0 ? (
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
