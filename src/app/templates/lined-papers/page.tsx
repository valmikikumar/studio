
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Lined Paper Templates for Google Docs - Printable',
    description: 'Download free, printable lined paper templates for Google Docs. Choose from various spacings like college-ruled and wide-ruled. Perfect for notes, writing, and schoolwork.',
};


export default async function CategoryPage() {
  const categoryName = 'Lined Papers';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I print the lined paper?",
      answer: "After opening the template in Google Docs, simply go to \"File\" > \"Print\". The document is formatted for standard paper sizes (like US Letter or A4), so it should print perfectly."
    },
    {
      question: "Can I change the color of the lines?",
      answer: "Yes. The lines in our templates are typically created using a table or drawing object. You can select the lines and use the Google Docs toolbar to change the border color to blue, black, or any other color you prefer."
    },
    {
      question: "Can I type on this paper?",
      answer: "These templates are designed to be printed for handwriting. While you can type in Google Docs, the text will not automatically align with the lines. The primary purpose is to provide a printable, physical writing guide."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Lined Paper Templates for Google Docs"
        pageDescription="Need some lined paper? Our free, printable templates for Google Docs give you a perfect digital notebook page in seconds. Ideal for students, writers, and anyone who needs a simple, clean writing guide."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Simple Power of a Lined Page</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Sometimes, the simplest tools are the most effective. Lined paper provides a fundamental structure for writing, guiding your handwriting to ensure neatness and readability. It's an essential tool for students taking notes, writers drafting ideas, and anyone jotting down a list. In a digital world, the need for a simple, printable sheet of lined paper hasn't disappeared. Whether you've run out of your physical notebook or need a specific ruling for a project, a digital template can be a lifesaver.
            </p>
            <p>
              Our free lined paper templates for Google Docs are incredibly straightforward. With a single click, you can create a perfectly formatted document of printable lined paper. We offer different standard spacings, such as college-ruled for more text per page and wide-ruled for younger students or those with larger handwriting. It's the quickest and easiest way to get a clean sheet of lined paper, ready for you to print or use for digital handwriting on a tablet.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
