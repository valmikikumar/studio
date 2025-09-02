"use client";

import { useState } from 'react';
import type { Template } from '@/lib/types';
import TemplateCard from './template-card';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Button } from './ui/button';
import { Filter } from 'lucide-react';

interface TemplateGridProps {
  templates: Template[];
}

const ITEMS_PER_PAGE = 9;

export default function TemplateGrid({ templates }: TemplateGridProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(templates.length / ITEMS_PER_PAGE);
  const paginatedTemplates = templates.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold font-headline">All Templates</h2>
            <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
            </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedTemplates.map((template) => (
            <TemplateCard key={template.id} template={template} />
            ))}
        </div>

        {totalPages > 1 && (
            <div className="mt-12">
            <Pagination>
                <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(currentPage - 1);
                    }}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : undefined}
                    />
                </PaginationItem>
                {[...Array(totalPages)].map((_, index) => (
                    <PaginationItem key={index}>
                    <PaginationLink
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(index + 1);
                        }}
                        isActive={currentPage === index + 1}
                    >
                        {index + 1}
                    </PaginationLink>
                    </PaginationItem>
                ))}
                <PaginationItem>
                    <PaginationNext
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(currentPage + 1);
                    }}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : undefined}
                    />
                </PaginationItem>
                </PaginationContent>
            </Pagination>
            </div>
        )}
    </div>
  );
}
