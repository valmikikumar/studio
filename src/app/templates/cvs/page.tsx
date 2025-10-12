
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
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

  const faqItems = [
    {
      question: "What's the main difference between a CV and a resume?",
      answer: "The biggest differences are length and purpose. A resume is a brief summary (1-2 pages) of your skills and experience tailored to a specific job. A CV is a detailed history of your academic and professional life and can be several pages long. Use a resume for most jobs in the US and Canada, and a CV for academic, scientific, or medical positions, as well as for most jobs outside of North America."
    },
    {
      question: "What sections should I include in my CV?",
      answer: "A standard academic CV includes: Contact Information, Research Objective or Personal Statement, Education, Publications, Presentations, Research Experience, Teaching Experience, Professional Experience, Skills, and References. Our templates provide placeholders for these sections."
    },
    {
      question: "Is it okay for a CV to be longer than two pages?",
      answer: "Yes, absolutely. Unlike a resume, there is no page limit for a CV. It should be as long as necessary to comprehensively detail your academic and professional background."
    }
  ];

  return (
    <CategoryPageLayout
      categoryName={categoryName}
      pageTitle="Free CV (Curriculum Vitae) Templates"
      pageDescription="Detail your academic and professional accomplishments with our clean and comprehensive CV templates for Google Docs. Ideal for researchers, academics, and international job seekers."
      templates={categoryTemplates}
      faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
