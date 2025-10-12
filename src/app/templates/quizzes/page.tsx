
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Quiz Templates for Google Docs & Forms - Printable & Editable',
    description: 'Create quizzes for your classroom or training with our free templates for Google Docs and Forms. Find formats for multiple choice, short answer, and more. Easy to print or share online.',
};


export default async function CategoryPage() {
  const categoryName = 'Quizzes';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "Which tool is better for quizzes: Google Docs or Google Forms?",
      answer: "For online quizzes, Google Forms is far superior. It allows you to create interactive questions, set correct answers for automatic grading, and collect results digitally. Our Google Docs templates are best for creating traditional, printable quizzes that you hand out in the classroom."
    },
    {
      question: "Can I create an answer key with these templates?",
      answer: "Yes. With the Google Docs templates, you can simply make a second copy of your quiz and fill in the correct answers to create your answer key. In Google Forms, you can define the correct answers directly within the form settings."
    },
    {
      question: "Are the templates easy to edit?",
      answer: "Absolutely. After making a copy, you can click on any part of the template to type your own questions and answer choices. You can easily add or remove question sections to fit the length of your quiz."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Quiz Templates for Google Docs & Forms"
        pageDescription="Quickly create assessments for your students or trainees. Our free quiz templates provide a clean, organized format, saving you time on preparation."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
