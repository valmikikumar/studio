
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
    title: 'Free Survey Templates for Google Docs & Forms - Customer Feedback & More',
    description: 'Gather valuable insights with our free survey templates for Google Docs and Google Forms. Perfect for customer satisfaction, market research, and employee feedback. Easy to customize and share.',
};


export default function CategoryPage() {
  const categoryName = 'Surveys';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Survey Templates for Google Docs & Forms</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Make data-driven decisions. Our free survey templates provide a structured way to collect feedback, conduct research, and understand your audience.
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Should I use Google Docs or Google Forms for my survey?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For collecting and analyzing data, Google Forms is almost always the better choice. It creates an interactive web form for users to fill out, and it automatically compiles all responses into a Google Sheet for easy analysis. Our Google Docs templates are best used as a planning tool to draft your questions and structure before building the survey in Google Forms.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I customize the questions in the templates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. The questions in our templates are just suggestions. You should edit, add, or remove questions to perfectly match the specific information you are trying to gather.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How can I increase my survey response rate?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            To get more responses, keep your survey as short and focused as possible. Start with an introduction that explains the purpose and how long it will take. Make sure questions are clear and easy to answer. Offering a small incentive, like a discount or entry into a giveaway, can also significantly boost participation.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
