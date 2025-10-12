
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Funeral Program Templates for Google Docs - Memorial & Celebration of Life',
    description: 'Create a beautiful and dignified funeral program with our free, editable templates for Google Docs. Honor your loved one with our easy-to-customize designs for memorial services.',
};


export default async function CategoryPage() {
  const categoryName = 'Funeral Programs';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What should be included in a funeral program?",
      answer: "A typical program includes a cover with a photo of the deceased, their name, and dates of birth and death. Inside, you'll usually find the order of service (music, readings, eulogy), an obituary or life summary, and sometimes photos, song lyrics, or a thank-you note to guests."
    },
    {
      question: "How do I add photos to the template?",
      answer: "The templates have placeholder images. Simply click on a placeholder and use the \"Replace image\" option in the Google Docs toolbar to upload your own photos from your computer. You can resize and move them as needed."
    },
    {
      question: "What's the best way to print the programs?",
      answer: "Most of our templates are designed as bi-fold programs. After editing, download the file as a PDF. You can then print it double-sided on quality paper (a light cardstock or heavy-weight paper works well) and fold it in the middle. For best results, consider using a professional print shop."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Funeral Program Templates for Google Docs"
        pageDescription="Create a heartfelt tribute for a celebration of life. Our free, elegant funeral program templates for Google Docs help you honor the memory of your loved one with grace and dignity."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">A Dignified Tribute to a Life Well Lived</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              During a difficult time of loss, creating a funeral program is a meaningful way to honor and remember a loved one. A funeral program, or memorial service bulletin, serves as a guide to the service for guests and becomes a cherished keepsake for friends and family. It typically includes an order of service, an obituary, photos, and perhaps a special poem or message. Crafting this tribute should be a seamless process, not an additional source of stress.
            </p>
            <p>
              Our free funeral program templates for Google Docs are designed to help you create a beautiful and dignified memorial document with ease. We offer a selection of tasteful, respectful, and elegant designs. The templates provide a pre-formatted structure, allowing you to focus on choosing the photos and writing the words that best celebrate the life of your loved one. Each template is fully editable, so you can customize it to create a truly personal tribute.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
