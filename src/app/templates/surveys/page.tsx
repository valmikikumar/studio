
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Survey Templates for Google Docs & Forms - Customer Feedback & More',
    description: 'Gather valuable insights with our free survey templates for Google Docs and Google Forms. Perfect for customer satisfaction, market research, and employee feedback. Easy to customize and share.',
};


export default async function CategoryPage() {
  const categoryName = 'Surveys';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Should I use Google Docs or Google Forms for my survey?",
      answer: "For collecting and analyzing data, Google Forms is almost always the better choice. It creates an interactive web form for users to fill out, and it automatically compiles all responses into a Google Sheet for easy analysis. Our Google Docs templates are best used as a planning tool to draft your questions and structure before building the survey in Google Forms."
    },
    {
      question: "Can I customize the questions in the templates?",
      answer: "Absolutely. The questions in our templates are just suggestions. You should edit, add, or remove questions to perfectly match the specific information you are trying to gather."
    },
    {
      question: "How can I increase my survey response rate?",
      answer: "To get more responses, keep your survey as short and focused as possible. Start with an introduction that explains the purpose and how long it will take. Make sure questions are clear and easy to answer. Offering a small incentive, like a discount or entry into a giveaway, can also significantly boost participation."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Survey Templates for Google Docs & Forms"
        pageDescription="Make data-driven decisions. Our free survey templates provide a structured way to collect feedback, conduct research, and understand your audience."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Uncovering Insights with Effective Surveys</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Information is power. Whether you're a business trying to understand customer needs, a researcher gathering data, or an organization polling its members, surveys are an invaluable tool for collecting information. A well-designed survey asks the right questions in the right way, leading to clear, actionable insights. The structure and flow of your survey are critical to maximizing response rates and obtaining high-quality data.
            </p>
            <p>
              Our free survey templates, designed for both Google Docs and Google Forms, give you a professional starting point. While Google Forms is the ideal tool for interactive, online surveys that automatically collect and analyze responses, our Google Docs templates are perfect for designing printable surveys or for mapping out your questions before building your form. We provide templates for common use cases like customer satisfaction, market research, and event feedback to help you get started quickly.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
