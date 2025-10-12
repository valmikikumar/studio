
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Certificate Templates for Google Docs - Printable & Editable',
    description: 'Recognize achievement and celebrate success with our free, professional certificate templates for Google Docs. Perfect for schools, businesses, and clubs. Easily customizable and printable.',
};


export default async function CategoryPage() {
  const categoryName = 'Certificates';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "What kind of certificates can I create?",
      answer: "Our templates are versatile and can be adapted for almost any purpose, including certificates of achievement, completion, appreciation, participation, excellence, and awards for school, sports, or corporate settings."
    },
    {
      question: "How do I add names and dates to the template?",
      answer: "After making a copy of the template in Google Docs, all the text fields are fully editable. You can simply click on the placeholder text (like \"[Recipient Name]\") and type in your own information. You can also change the font, size, and color of the text."
    },
    {
      question: "Can I add a logo or signature to the certificate?",
      answer: "Yes. You can easily insert your company, school, or organization's logo into the document. For signatures, you can either sign the printed certificate by hand or insert a digital image of a signature for a fully electronic award."
    },
    {
      question: "What's the best paper to print certificates on?",
      answer: "For a more official and durable feel, we recommend printing your certificates on a heavier paper, such as cardstock or parchment paper. This will give them a professional weight and finish that standard printer paper lacks."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Certificate Templates for Google Docs"
        pageDescription="Acknowledge accomplishments with style. Our beautiful, free certificate templates for Google Docs make it easy to create professional awards for any occasion. Fully editable, printable, and ready in minutes."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Celebrating Milestones with Professional Certificates</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Recognizing effort, achievement, and participation is a powerful way to boost morale, encourage continued excellence, and show appreciation. A certificate is a tangible symbol of accomplishment that holds significant value for the recipient. Whether it's for completing a course, winning a competition, or acknowledging years of service, a well-designed certificate formalizes the recognition and makes the moment more memorable.
            </p>
            <p>
              Creating a polished certificate from scratch can be time-consuming. Our free certificate templates for Google Docs provide a quick and easy solution. Choose from a wide variety of professional designs—from formal and elegant to fun and modern—to perfectly match the tone of your award. Each template is fully customizable, allowing you to create a personalized certificate that will be cherished for years to come.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
