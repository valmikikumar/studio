
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free Cover Letter Templates for Google Docs - Professional & Editable',
    description: 'Write a compelling cover letter that gets you hired with our free, professional templates for Google Docs. Formatted to match our resume templates. Easy to edit and download as a PDF.',
};


export default function CategoryPage() {
  const categoryName = 'Cover Letters';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Cover Letter Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Introduce yourself professionally and make a great first impression. Our free cover letter templates are designed to complement our resume templates and help you stand out in your job application.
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
          <h2 className="text-3xl font-bold mb-4">The Perfect Introduction to Your Resume</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A cover letter is your opportunity to speak directly to the hiring manager. It goes beyond the bullet points of a resume, allowing you to showcase your personality, explain your motivation for the role, and connect your skills to the specific needs of the company. A well-written cover letter can be the deciding factor that gets your application moved to the top of the pile. It shows you've done your research and are genuinely interested in the position.
            </p>
            <p>
              Formatting a cover letter correctly is crucial for a professional presentation. Our free cover letter templates for Google Docs are built on the standard business letter format, ensuring your document is clean, readable, and professional. Many of our designs are created to visually match our resume templates, allowing you to submit a coordinated, branded application package that demonstrates your attention to detail.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How long should a cover letter be?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            A cover letter should be concise and to the point. Aim for three to four paragraphs, and never exceed one page. The goal is to highlight your most relevant qualifications and entice the reader to look at your resume.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Should my cover letter match my resume?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, it's a great idea! Using a matching design for your resume and cover letter creates a cohesive and professional brand for yourself. We offer many complementary resume and cover letter template sets.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">What's the best way to submit my cover letter?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Unless the job application specifically asks you to paste it into a text box, you should always download your cover letter as a PDF from Google Docs and submit it as a separate file alongside your resume. This preserves your formatting perfectly.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
