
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
    title: 'Free Letterhead Templates for Google Docs - Professional & Printable',
    description: 'Create official company correspondence with our free, professional letterhead templates for Google Docs. Easily add your logo and contact information. Perfect for businesses of all sizes.',
};


export default function CategoryPage() {
  const categoryName = 'Letterheads';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Letterhead Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Elevate your business communications with our professional letterhead templates. Designed for Google Docs, our free templates make it simple to create branded documents that command respect and build trust.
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
          <h2 className="text-3xl font-bold mb-4">Establishing a Professional Identity</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In business communication, presentation matters. A letterhead is a cornerstone of your corporate identity, lending an air of professionalism, authority, and credibility to every document you send. It's the official stationery of your company, instantly identifying the correspondence as yours. Whether you're sending a formal proposal, a client letter, or an internal memo, using a consistent, well-designed letterhead reinforces your brand and shows that you pay attention to detail.
            </p>
            <p>
              Our free letterhead templates for Google Docs make it incredibly easy to establish this professional standard. We offer a range of designs, from clean and minimalist to classic and corporate. Each template includes placeholders for your company logo, name, address, and contact information. Simply choose a design that aligns with your brand, add your details, and you'll have a professional letterhead ready to use for all your official communications.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I add my company logo?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Our templates have a placeholder for your logo. Simply click on the placeholder image, and use the "Replace image" option in the Google Docs toolbar to upload your own logo file. You can then resize and reposition it as needed.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I change the fonts and colors?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. After you make a copy of the template, it is fully yours to customize. You can change the font styles, sizes, and colors to perfectly match your official brand guidelines, ensuring consistency across all your materials.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Is it possible to print documents with this letterhead?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. The letterhead is part of the document's header and footer. When you print your document, the letterhead will appear on the page. For the most professional result, consider printing on high-quality paper. You can also download the document as a PDF to send digitally.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
