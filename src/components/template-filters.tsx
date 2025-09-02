
"use client";

import { useState, useEffect } from 'react';
import type { Template } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';

interface TemplateFiltersProps {
  templates: Template[];
  onFilterChange: (filteredTemplates: Template[]) => void;
  showSubFilters?: boolean;
}

const subFilterTags = ["College", "Modern", "Professional", "Simple"];

export default function TemplateFilters({ templates, onFilterChange, showSubFilters = true }: TemplateFiltersProps) {
  const [sortBy, setSortBy] = useState('recommended');
  const [filterBy, setFilterBy] = useState('All');

  useEffect(() => {
    let processedTemplates = [...templates];

    // Sorting logic
    if (sortBy === 'latest') {
      // Assuming higher ID means latest. Adjust if there's a date field.
      processedTemplates.sort((a, b) => parseInt(b.id) - parseInt(a.id));
    } else {
      // "Recommended" might be the default or have custom logic,
      // for now, it keeps the original order.
      processedTemplates = [...templates];
    }
    
    // Filtering logic
    if (filterBy !== 'All') {
      processedTemplates = processedTemplates.filter(template => 
        template.tags.some(tag => tag.toLowerCase() === filterBy.toLowerCase())
      );
    }
    
    onFilterChange(processedTemplates);
  }, [sortBy, filterBy, templates, onFilterChange]);


  return (
    <div className="mb-6">
      <div className="flex justify-end mb-4">
        <Tabs value={sortBy} onValueChange={setSortBy} className="w-auto">
          <TabsList>
            <TabsTrigger value="recommended">Recommended</TabsTrigger>
            <TabsTrigger value="latest">Latest</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {showSubFilters && (
        <div className="flex items-center gap-2">
          {['All', ...subFilterTags].map((tag) => (
             <Button
              key={tag}
              variant={filterBy === tag ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterBy(tag)}
              className={cn("rounded-full font-normal", 
                filterBy === tag 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200'
              )}
            >
              {tag}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
