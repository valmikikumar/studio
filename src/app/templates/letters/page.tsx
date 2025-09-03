
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Metadata } from 'next';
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

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Letter Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Craft perfectly formatted letters for any personal or professional situation. Our free Google Docs templates provide the proper structure for business correspondence, cover letters, thank-you notes, and much more.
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">What is the standard format for a business letter?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The most common format is the "block format," where all text is left-aligned and single-spaced, with a double space between paragraphs. Our business letter templates are set up in this standard format, including placeholders for your address, the recipient's address, the date, and the closing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I use these templates for cover letters?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, absolutely. We have specific cover letter templates that are structured to impress hiring managers. They follow the same professional formatting as business letters but are tailored for job applications.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">How do I customize a letter template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Once you make a copy in Google Docs, you can edit everything. Simply click on the placeholder text like "[Your Name]" or "[Company Name]" and type your own information. You can also change fonts and margins if you wish.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
