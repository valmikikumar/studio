
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Lesson Plan Templates for Google Docs - For Teachers',
    description: 'Streamline your teaching with our free, editable lesson plan templates for Google Docs. Find daily, weekly, and subject-specific formats. Easy to customize, print, and share.',
};


export default async function CategoryPage() {
  const categoryName = 'Lesson Plans';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Are these templates adaptable for different grade levels?",
      answer: "Yes. Our templates are designed to be generic enough to work for any grade level, from elementary school to high school. You can easily customize the sections and content to fit the complexity and subject matter you are teaching."
    },
    {
      question: "Can I share my lesson plans with colleagues?",
      answer: "Absolutely. Google Docs is perfect for collaboration. You can share your lesson plan files with your grade-level team or department, making it easy to plan together, share resources, and ensure consistency."
    },
    {
      question: "How do I use the templates?",
      answer: "Simply find a lesson plan format you like, make a copy in your Google Drive, and start typing. The structured tables and text boxes make it easy to fill in your information. You can keep your plans digitally organized or print them for your planning binder."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Lesson Plan Templates for Google Docs"
        pageDescription="Organize your curriculum and deliver engaging lessons with ease. Our free, customizable lesson plan templates for Google Docs help teachers structure their objectives, activities, and assessments."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
