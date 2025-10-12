
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Cover Letter Templates for Google Docs - Professional & Editable',
    description: 'Write a compelling cover letter that gets you hired with our free, professional templates for Google Docs. Formatted to match our resume templates. Easy to edit and download as a PDF.',
};


export default async function CategoryPage() {
  const categoryName = 'Cover Letters';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How long should a cover letter be?",
      answer: "A cover letter should be concise and to the point. Aim for three to four paragraphs, and never exceed one page. The goal is to highlight your most relevant qualifications and entice the reader to look at your resume."
    },
    {
      question: "Should my cover letter match my resume?",
      answer: "Yes, it's a great idea! Using a matching design for your resume and cover letter creates a cohesive and professional brand for yourself. We offer many complementary resume and cover letter template sets."
    },
    {
      question: "What's the best way to submit my cover letter?",
      answer: "Unless the job application specifically asks you to paste it into a text box, you should always download your cover letter as a PDF from Google Docs and submit it as a separate file alongside your resume. This preserves your formatting perfectly."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Cover Letter Templates for Google Docs"
        pageDescription="Introduce yourself professionally and make a great first impression. Our free cover letter templates are designed to complement our resume templates and help you stand out in your job application."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
