
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free Proposal Templates for Google Docs - Business, Project & More',
    description: 'Win your next project with our free, professional proposal templates for Google Docs. Perfect for business proposals, project bids, and client pitches. Fully editable and easy to customize.',
};


export default function CategoryPage() {
  const categoryName = 'Proposals';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Proposal Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Create compelling, professional proposals that close deals. Our free Google Docs templates provide the perfect structure for outlining your projects, services, and value proposition.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
          <TemplateGrid templates={categoryTemplates} />
        </main>
      </div>

       <section className="mt-16 text-left space-y-12">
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What are the essential sections of a business proposal?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            A strong proposal typically includes: an executive summary, a section detailing the client's problem or need, your proposed solution, a clear scope of work with deliverables, a project timeline, a breakdown of costs, and information about your company and qualifications. Our templates include placeholders for all these sections.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I customize these templates with my company's branding?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. We encourage you to customize them. You can add your company logo, change the colors and fonts to match your brand identity, and tailor every section to the specific client you're pitching.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How should I deliver my final proposal to a client?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For a professional touch, you should always send your proposal as a PDF. After you've finished editing in Google Docs, go to "File" > "Download" > "PDF Document". This creates a clean, non-editable version that you can email to your client.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
