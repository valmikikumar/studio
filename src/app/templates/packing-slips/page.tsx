
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Packing Slip Templates for Google Sheets & Docs',
    description: 'Ensure accurate shipments with our free, professional packing slip templates for Google Sheets and Docs. Easy to edit and print. Perfect for e-commerce and small businesses.',
};


export default async function CategoryPage() {
  const categoryName = 'Packing Slips';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What is the difference between a packing slip and an invoice?",
      answer: "A packing slip details the physical items contained within the shipment and is included with the package. An invoice is a financial document that requests payment for the goods and is typically sent separately (often via email). A packing slip usually does not include prices."
    },
    {
      question: "Should I use Google Docs or Google Sheets?",
      answer: "Both work well, but Google Sheets is often preferred for its grid layout, which makes it easy to list items, quantities, and SKU numbers in a clean, organized table. Google Docs can be used for a more free-form or stylized slip."
    },
    {
      question: "Can I add my company logo?",
      answer: "Yes. Our templates are fully customizable. You can easily add your business logo, contact information, and even a personalized thank-you message to enhance your branding."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Packing Slip Templates for Google Sheets & Docs"
        pageDescription="Streamline your shipping process and reduce errors. Our free packing slip templates make it easy to create clear, professional documentation for every order. Ideal for online stores and businesses."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Accuracy and Professionalism in Every Shipment</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              For any business that ships products, a packing slip is an essential document. It serves as a comprehensive checklist of the items included in a shipment, ensuring both the sender and the recipient can verify the contents of the package. A clear and accurate packing slip reduces shipping errors, simplifies returns, and provides a professional touch that builds customer confidence and satisfaction. It's a critical component of a smooth and efficient order fulfillment process.
            </p>
            <p>
              Our free packing slip templates for Google Sheets and Google Docs provide a simple, effective solution. The templates include all the necessary fields: your company's information, the customer's shipping address, order details, and itemized lists with quantities and descriptions. Using a standardized template ensures that your documentation is consistent and professional for every order you send out.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
