

import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free CV (Curriculum Vitae) Templates for Google Docs',
    description: 'Create a comprehensive academic or professional CV with our free, editable templates for Google Docs. Perfect for applications in academia, research, and international jobs.',
};


export default async function CategoryPage() {
  const categorySlug = 'cvs';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'CVs';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free CV (Curriculum Vitae) Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Detail your academic and professional accomplishments with our clean and comprehensive CV templates for Google Docs. Ideal for researchers, academics, and international job seekers.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <TemplateGrid templates={categoryTemplates} />
        </main>
      </div>

       <section className="mt-16 text-left space-y-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">A Comprehensive Look at Your Career</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A Curriculum Vitae (CV) provides a full, in-depth account of your professional and academic history. Unlike a resume, which is a concise, typically one-page summary tailored to a specific job, a CV is more detailed and often longer. It's the standard format for applications in academia (like research, teaching, and fellowships) and is also common for international job applications. A CV includes publications, presentations, research experience, honors, and other scholarly achievements.
            </p>
            <p>
              Our free CV templates for Google Docs provide a professional and academic-focused structure to help you organize your extensive experience. The templates include sections for all the key areas of a comprehensive CV, ensuring your document is well-organized, easy to read, and meets the rigorous standards of academic and international hiring committees.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What's the main difference between a CV and a resume?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The biggest differences are length and purpose. A resume is a brief summary (1-2 pages) of your skills and experience tailored to a specific job. A CV is a detailed history of your academic and professional life and can be several pages long. Use a resume for most jobs in the US and Canada, and a CV for academic, scientific, or medical positions, as well as for most jobs outside of North America.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">What sections should I include in my CV?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            A standard academic CV includes: Contact Information, Research Objective or Personal Statement, Education, Publications, Presentations, Research Experience, Teaching Experience, Professional Experience, Skills, and References. Our templates provide placeholders for these sections.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Is it okay for a CV to be longer than two pages?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, absolutely. Unlike a resume, there is no page limit for a CV. It should be as long as necessary to comprehensively detail your academic and professional background.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
