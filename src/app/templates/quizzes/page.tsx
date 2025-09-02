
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
    title: 'Free Quiz Templates for Google Docs & Forms - Printable & Editable',
    description: 'Create quizzes for your classroom or training with our free templates for Google Docs and Forms. Find formats for multiple choice, short answer, and more. Easy to print or share online.',
};


export default function CategoryPage() {
  const categoryName = 'Quizzes';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Quiz Templates for Google Docs & Forms</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Quickly create assessments for your students or trainees. Our free quiz templates provide a clean, organized format, saving you time on preparation.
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
          <h2 className="text-3xl font-bold mb-4">Effortless Assessment Creation for Educators</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Quizzes are an essential tool in education for gauging student understanding and tracking progress. However, formatting a quiz can be a time-consuming task for busy teachers. A well-structured quiz paper should be clear, easy for students to read, and simple for teachers to grade. It needs clear instructions, well-defined spaces for answers, and an organized layout.
            </p>
            <p>
              Our free quiz templates for Google Docs and Google Forms are designed to streamline this process. For printable tests, our Google Docs templates offer clean layouts for various question types, including multiple choice, fill-in-the-blank, and short answer. For online assessments, Google Forms is the ideal tool, as it can automatically grade multiple-choice questions and collect all responses in one place. Our templates give you a professional starting point, so you can focus on writing great questions, not on formatting.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Which tool is better for quizzes: Google Docs or Google Forms?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For online quizzes, Google Forms is far superior. It allows you to create interactive questions, set correct answers for automatic grading, and collect results digitally. Our Google Docs templates are best for creating traditional, printable quizzes that you hand out in the classroom.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I create an answer key with these templates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. With the Google Docs templates, you can simply make a second copy of your quiz and fill in the correct answers to create your answer key. In Google Forms, you can define the correct answers directly within the form settings.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are the templates easy to edit?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. After making a copy, you can click on any part of the template to type your own questions and answer choices. You can easily add or remove question sections to fit the length of your quiz.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
