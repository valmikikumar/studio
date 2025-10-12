
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Letterhead Templates for Google Docs - Professional & Printable',
    description: 'Create official company correspondence with our free, professional letterhead templates for Google Docs. Easily add your logo and contact information. Perfect for businesses of all sizes.',
};


export default async function CategoryPage() {
  const categoryName = 'Letterheads';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I add my company logo?",
      answer: "Our templates have a placeholder for your logo. Simply click on the placeholder image, and use the \"Replace image\" option in the Google Docs toolbar to upload your own logo file. You can then resize and reposition it as needed."
    },
    {
      question: "Can I change the fonts and colors?",
      answer: "Yes. After you make a copy of the template, it is fully yours to customize. You can change the font styles, sizes, and colors to perfectly match your official brand guidelines, ensuring consistency across all your materials."
    },
    {
      question: "Is it possible to print documents with this letterhead?",
      answer: "Absolutely. The letterhead is part of the document's header and footer. When you print your document, the letterhead will appear on the page. For the most professional result, consider printing on high-quality paper. You can also download the document as a PDF to send digitally."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Letterhead Templates for Google Docs"
        pageDescription="Elevate your business communications with our professional letterhead templates. Designed for Google Docs, our free templates make it simple to create branded documents that command respect and build trust."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
