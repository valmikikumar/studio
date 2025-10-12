
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Seating Chart Templates for Google Docs',
    description: 'Organize your wedding reception with our free, editable seating chart templates for Google Docs. Find designs to match your theme. Easy to customize and print for your big day.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding Seating Charts';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }
  
  const faqItems = [
    {
      question: "When should I make my seating chart?",
      answer: "You should start working on your seating chart after all your RSVPs have come in and you have a final guest count. This is typically about two to three weeks before the wedding."
    },
    {
      question: "How do I edit the template?",
      answer: "Our templates use tables or text boxes for the guest lists. After making a copy in Google Docs, you can simply click and type to replace the placeholder names with your guests' names and their assigned table numbers."
    },
    {
      question: "What's the best way to display the seating chart?",
      answer: "Most couples print their seating chart on a large poster board and display it on an easel at the entrance of the reception area. After customizing your template, download it as a high-quality PDF and send it to a local or online print shop that offers large-format printing."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Seating Chart Templates"
        pageDescription="Guide your guests to their seats in style. Our free, elegant seating chart templates for Google Docs make it easy to organize your reception and create a beautiful display."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">A Seamless Seating Experience for Your Guests</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A wedding seating chart is an essential element for an organized and enjoyable reception. It eliminates confusion and ensures that guests can easily find their tables, allowing the celebration to begin smoothly. A well-thought-out seating plan also gives you the opportunity to seat guests with people they know and will enjoy talking to, fostering a warm and convivial atmosphere. Beyond its practical function, a beautifully designed seating chart can serve as a stylish piece of decor at the entrance to your reception venue.
            </p>
            <p>
              Creating a seating chart can feel like a complex puzzle, but our free templates for Google Docs are here to simplify the process. We provide beautifully designed, easy-to-edit formats. Once you have your final guest list and table arrangements, you can quickly type the names into our templates. It's a simple way to create a polished, professional-looking chart that you can have printed for display.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
