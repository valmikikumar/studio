
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Proposal Templates for Google Docs - Business, Project & More',
    description: 'Win your next project with our free, professional proposal templates for Google Docs. Perfect for business proposals, project bids, and client pitches. Fully editable and easy to customize.',
};


export default async function CategoryPage() {
  const categoryName = 'Proposals';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What are the essential sections of a business proposal?",
      answer: "A strong proposal typically includes: an executive summary, a section detailing the client's problem or need, your proposed solution, a clear scope of work with deliverables, a project timeline, a breakdown of costs, and information about your company and qualifications. Our templates include placeholders for all these sections."
    },
    {
      question: "Can I customize these templates with my company's branding?",
      answer: "Absolutely. We encourage you to customize them. You can add your company logo, change the colors and fonts to match your brand identity, and tailor every section to the specific client you're pitching."
    },
    {
      question: "How should I deliver my final proposal to a client?",
      answer: "For a professional touch, you should always send your proposal as a PDF. After you've finished editing in Google Docs, go to \"File\" > \"Download\" > \"PDF Document\". This creates a clean, non-editable version that you can email to your client."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Proposal Templates for Google Docs"
        pageDescription="Create compelling, professional proposals that close deals. Our free Google Docs templates provide the perfect structure for outlining your projects, services, and value proposition."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Crafting Proposals That Win</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A well-crafted proposal is your key to winning new business. It's a persuasive document that does more than just outline a project and its cost; it demonstrates your understanding of a client's needs, showcases your expertise, and convinces them that you are the right choice. A professional, organized proposal builds credibility and sets the stage for a successful partnership. It should be clear, concise, and tailored to the specific client and project.
            </p>
            <p>
              Starting a proposal from a blank page can be daunting. Our free proposal templates for Google Docs are designed to give you a head start. They provide a proven structure with all the essential sections, such as an introduction, problem statement, proposed solution, scope of work, timeline, and pricing. By using our templates, you can ensure your proposal is comprehensive and professionally formatted, allowing you to focus on creating content that will wow your potential clients.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
