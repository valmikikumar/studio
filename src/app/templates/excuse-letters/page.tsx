
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Excuse Letter Templates for Google Docs - School & Work',
    description: 'Create a formal excuse letter for school or work with our free, editable templates for Google Docs. Find formats for sick days, appointments, and other absences.',
};


export default async function CategoryPage() {
  const categoryName = 'Excuse Letters';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "What information should I include in an excuse letter?",
      answer: "You should always include the date, your name (or your child's name), the dates of the absence, a brief and clear reason for the absence (e.g., \"due to a scheduled doctor's appointment\"), and a closing. Our templates have placeholders for all this information."
    },
    {
      question: "Do I need to provide a lot of detail about the reason for absence?",
      answer: "No, it's best to be brief and to the point. You do not need to share private medical details. A simple statement like \"due to illness\" or \"for a family matter\" is usually sufficient."
    },
    {
      question: "How should I submit the letter?",
      answer: "This depends on the school or employer's policy. You can print the letter and sign it to be delivered by hand, or you can download it as a PDF from Google Docs and email it to the appropriate person."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Excuse Letter Templates for Google Docs"
        pageDescription="Easily write a formal note to explain an absence from school or work. Our free, simple templates for Google Docs provide the correct format for any situation."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Formal and Respectful Absence Notes</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Whether for a student missing a day of school or an employee needing to document an absence, an excuse letter is a formal piece of communication that shows responsibility and respect. Writing a proper letter is important for maintaining good records and a positive relationship with a school or employer. It needs to be clear, concise, and contain all the necessary information: the name of the person, the date(s) of absence, and a brief, honest reason for the absence.
            </p>
            <p>
              Our free excuse letter templates for Google Docs make writing these notes simple. We provide a standard, professional letter format that you can quickly fill in. The templates ensure you include all the required information in a respectful tone. It's the easiest way to handle the necessary paperwork for absences due to illness, appointments, or other personal matters.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
