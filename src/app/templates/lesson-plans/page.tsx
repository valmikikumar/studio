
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
    title: 'Free Lesson Plan Templates for Google Docs - For Teachers',
    description: 'Streamline your teaching with our free, editable lesson plan templates for Google Docs. Find daily, weekly, and subject-specific formats. Easy to customize, print, and share.',
};


export default function CategoryPage() {
  const categoryName = 'Lesson Plans';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return(
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Lesson Plan Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Organize your curriculum and deliver engaging lessons with ease. Our free, customizable lesson plan templates for Google Docs help teachers structure their objectives, activities, and assessments.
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
          <h2 className="text-3xl font-bold mb-4">Effective Teaching Through Thoughtful Planning</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A well-structured lesson plan is the backbone of effective teaching. It's a teacher's guide for a lesson, outlining learning objectives, detailing activities, listing necessary materials, and planning for assessment. Thoughtful lesson planning not only ensures you cover the required curriculum but also helps you create a more engaging and meaningful learning experience for your students. It allows you to anticipate challenges, manage classroom time effectively, and differentiate instruction to meet the needs of all learners.
            </p>
            <p>
              Our free lesson plan templates for Google Docs are designed by educators, for educators. We provide a variety of formats—from daily and weekly planners to detailed templates for individual subjects. Each template includes sections for key components like learning goals, standards, materials, instructional strategies, and evaluation methods. By using our templates, you can save valuable prep time and focus on what you do best: teaching.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Are these templates adaptable for different grade levels?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. Our templates are designed to be generic enough to work for any grade level, from elementary school to high school. You can easily customize the sections and content to fit the complexity and subject matter you are teaching.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I share my lesson plans with colleagues?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. Google Docs is perfect for collaboration. You can share your lesson plan files with your grade-level team or department, making it easy to plan together, share resources, and ensure consistency.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How do I use the templates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Simply find a lesson plan format you like, make a copy in your Google Drive, and start typing. The structured tables and text boxes make it easy to fill in your information. You can keep your plans digitally organized or print them for your planning binder.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
