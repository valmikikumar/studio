
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Report Templates for Google Docs - Business, Book, School & More',
    description: 'Create professional reports with our free, editable templates for Google Docs. Find formats for business reports, book reports, and other school projects. Easy to customize and print.',
};


export default async function CategoryPage() {
  const categoryName = 'Reports';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "Do these templates include a title page and table of contents?",
      answer: "Yes, many of our formal report templates include a professionally designed title page and a pre-formatted table of contents. The table of contents can be easily updated to reflect the headings in your report."
    },
    {
      question: "Are the templates formatted for a specific citation style (e.g., APA, MLA)?",
      answer: "The templates provide a general professional structure. While they don't enforce a specific citation style, Google Docs has built-in tools to help you add citations and bibliographies in MLA, APA, and Chicago formats, which you can easily use with our templates."
    },
    {
      question: "Can I add charts and graphs to my report?",
      answer: "Absolutely. You can create charts directly in Google Docs or create them in Google Sheets and easily insert them into your report. This is a great way to visualize your data and make your report more impactful."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Report Templates for Google Docs"
        pageDescription="Present your findings clearly and professionally. Our free report templates for Google Docs provide a structured format for business, academic, and school reports, ensuring your work is polished and easy to read."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Structured Reports for Clear Communication</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Whether in a corporate boardroom or a classroom, a well-structured report is essential for conveying information effectively. A good report presents data, analysis, and conclusions in a logical and organized manner. The format is key: a clean title page, a clear table of contents, proper headings, and consistent styling all contribute to the document's credibility and readability.
            </p>
            <p>
              Our free report templates for Google Docs are designed to give your work a professional framework. We offer templates for various needs, including formal business reports with sections for an executive summary and analysis, as well as simpler formats perfect for student book reports. By starting with a template, you can save time on formatting and focus on researching and writing high-quality content.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
