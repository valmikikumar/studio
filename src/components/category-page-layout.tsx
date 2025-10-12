
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import type { Template } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
    question: string;
    answer: string;
}

interface CategoryPageLayoutProps {
    categoryName: string;
    pageTitle: string;
    pageDescription: string;
    templates: Template[];
    children: React.ReactNode;
    faqItems?: FaqItem[];
}

export default function CategoryPageLayout({
    categoryName,
    pageTitle,
    pageDescription,
    templates,
    children,
    faqItems
}: CategoryPageLayoutProps) {
    return (
        <div className="container mx-auto px-4 py-8">
            <section className="mb-8 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">{pageTitle}</h1>
                <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
                    {pageDescription}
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

            <section className="mt-16 text-left space-y-12">
                {children}

                {faqItems && faqItems.length > 0 && (
                     <div className="mt-16">
                        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                        <div className="max-w-4xl mx-auto">
                            <Accordion type="single" collapsible className="w-full">
                                {faqItems.map((item, index) => (
                                    <AccordionItem value={`item-${index + 1}`} key={index}>
                                        <AccordionTrigger className="text-lg font-bold">{item.question}</AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground">
                                            {item.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
