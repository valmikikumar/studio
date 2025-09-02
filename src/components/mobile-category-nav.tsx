
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CategorySidebar from "./category-sidebar";
import type { Category } from "@/lib/types";

interface MobileCategoryNavProps {
    categories: Category[];
}

export default function MobileCategoryNav({ categories }: MobileCategoryNavProps) {
    return (
        <Accordion type="single" collapsible className="w-full bg-gray-50 rounded-lg border">
            <AccordionItem value="item-1" className="border-none">
                <AccordionTrigger className="px-4 py-3 text-sm font-medium hover:no-underline">
                    Templates
                </AccordionTrigger>
                <AccordionContent>
                    <div className="p-4 pt-0">
                       <CategorySidebar categories={categories} isSubcategory={true} />
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}
