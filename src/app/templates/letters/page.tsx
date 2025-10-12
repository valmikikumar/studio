
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Letter Templates for Google Docs - Formal, Business & More',
    description: 'Write perfect letters for any occasion with our free, editable letter templates for Google Docs. Find formats for business letters, cover letters, reference letters, and more.',
};


export default async function CategoryPage() {
  const categorySlug = 'letters';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Letters';

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What is the standard format for a business letter?",
      answer: "The most common format is the \"block format,\" where all text is left-aligned and single-spaced, with a double space between paragraphs. Our business letter templates are set up in this standard format, including placeholders for your address, the recipient's address, the date, and the closing."
    },
    {
      question: "Can I use these templates for cover letters?",
      answer: "Yes, absolutely. We have specific cover letter templates that are structured to impress hiring managers. They follow the same professional formatting as business letters but are tailored for job applications."
    },
    {
      question: "How do I customize a letter template?",
      answer: "Once you make a copy in Google Docs, you can edit everything. Simply click on the placeholder text like \"[Your Name]\" or \"[Company Name]\" and type your own information. You can also change fonts and margins if you wish."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Letter Templates for Google Docs"
        pageDescription="Craft perfectly formatted letters for any personal or professional situation. Our free Google Docs templates provide the proper structure for business correspondence, cover letters, thank-you notes, and much more."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Art of Effective Written Communication</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a world of instant messages and emails, a well-structured, formal letter still holds immense power. It conveys seriousness, professionalism, and respect. Whether you're applying for a job, sending a formal business inquiry, or expressing gratitude, the right format can significantly impact how your message is received. Knowing the correct structure—where to put the date, addresses, salutation, and closing—is key to making the right impression.
            </p>
            <p>
              Our free letter templates for Google Docs take the guesswork out of formatting. We provide properly structured templates for a wide variety of needs, including business letters, cover letters, resignation letters, letters of recommendation, and thank-you letters. By starting with one of our templates, you can ensure your correspondence is always professional and correctly formatted, allowing you to focus on crafting a clear and compelling message.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
