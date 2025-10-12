
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Family Tree Templates for Google Docs - Printable & Editable',
    description: 'Trace your roots and visualize your ancestry with our free, printable family tree templates for Google Docs. Perfect for school projects and genealogy enthusiasts. Easy to edit and customize.',
};


export default async function CategoryPage() {
  const categorySlug = 'family-trees';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Family Trees';

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I edit the names in the family tree?",
      answer: "Our templates use the Google Docs drawing editor. After making a copy, double-click the family tree to open the editor. You can then click on any text box to type in the names of your family members. You can also add new boxes and lines to expand the tree."
    },
    {
      question: "Can I add photos to the family tree?",
      answer: "While the basic Google Docs drawing tool doesn't easily support adding photos directly into the shapes, you can insert images into the document itself and arrange them around the tree for a scrapbook-style effect."
    },
    {
      question: "Are these templates good for a school project?",
      answer: "Yes, they are perfect for school projects! They provide a clean, easy-to-use format that students can fill out to present their family history in a clear and visually appealing way."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Family Tree Templates for Google Docs"
        pageDescription="Map out your heritage with our beautifully designed family tree templates. Free, easy to edit in Google Docs, and perfect for sharing with relatives or for a school project. Start building your family story today."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Discover and Document Your Ancestry</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A family tree is a powerful way to connect with your past and understand your roots. It's a visual chart that represents your family relationships, tracing your lineage back through generations. Creating a family tree is a rewarding project for anyone interested in genealogy, and it's a classic and beloved assignment for students. It helps bring history to life and creates a cherished document that can be passed down to future generations.
            </p>
            <p>
              Our free family tree templates for Google Docs make it simple to get started. Using the drawing tools within Google Docs, our templates provide a clear, organized structure that you can easily fill in. We offer various styles and sizes, from simple trees for a few generations to more complex charts for extensive family histories. They are perfect for printing, sharing, and presenting your family's unique story.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
