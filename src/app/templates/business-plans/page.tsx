
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Business Plan Templates for Google Docs - Professional & Editable',
    description: 'Outline your path to success with our free, professional business plan templates for Google Docs. Perfect for startups, small businesses, and entrepreneurs. Fully editable and comprehensive.',
};


export default async function CategoryPage() {
  const categoryName = 'Business Plans';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "Who should use these business plan templates?",
      answer: "Our templates are perfect for entrepreneurs, startups, small business owners, and students. They are designed to be versatile enough for a wide range of industries and business types, whether you're launching a tech startup, opening a retail store, or starting a consulting firm."
    },
    {
      question: "Can I collaborate with my co-founders on the business plan?",
      answer: "Absolutely. Google Docs is the ideal platform for collaboration. You can easily share the template with your team members, advisors, and mentors. Everyone can work on the document simultaneously, leave comments, and track changes in real-time, ensuring your plan is a collective effort."
    },
    {
      question: "Are these templates suitable for seeking bank loans or investments?",
      answer: "Yes, they are structured to include all the key information that banks and investors typically require. Our templates guide you through creating a comprehensive document that presents your business in a professional and credible light. However, we always recommend having a financial advisor review your final projections."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Business Plan Templates for Google Docs"
        pageDescription="Turn your vision into a reality. Our comprehensive business plan templates for Google Docs provide the structure you need to define your strategy, secure funding, and guide your company's growth. Free, professional, and easy to customize."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">From Idea to Enterprise: Your Strategic Blueprint</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Every successful business starts with a solid plan. A business plan is more than just a document; it's the foundation of your enterprise. It's a strategic roadmap that clarifies your vision, defines your objectives, and outlines the steps needed to achieve them. Whether you're seeking investment, applying for a loan, or simply creating a guide for your team, a well-thought-out business plan is essential. It forces you to think critically about every aspect of your business, from market analysis and competitive landscape to financial projections and marketing strategy.
            </p>
            <p>
              Our free business plan templates for Google Docs are designed to demystify this process. We provide a professionally structured framework that covers all the critical sections of a robust business plan, including executive summary, company description, market analysis, organization and management, services or products, and financial projections. By starting with our template, you can focus on the strategic thinking and research, confident that the structure and format are already optimized for success.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
