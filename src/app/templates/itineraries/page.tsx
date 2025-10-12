
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Itinerary Templates for Google Docs - Travel & Vacation Planner',
    description: 'Plan your perfect trip with our free, editable itinerary templates for Google Docs. Organize flights, hotels, and activities in one place. Perfect for travel and vacation planning.',
};


export default async function CategoryPage() {
  const categoryName = 'Itineraries';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase());

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Can I use these templates on my phone while traveling?",
      answer: "Yes! That's one of the best parts. Once you create your itinerary in Google Docs, you can access and edit it from the Google Docs app on your phone or tablet, even without an internet connection if you mark it for offline access."
    },
    {
      question: "Can I share the itinerary with my family or travel group?",
      answer: "Absolutely. Google Docs is built for collaboration. You can share the itinerary with your travel companions, and everyone can view or add to the plan in real-time. It's perfect for keeping your entire group on the same page."
    },
    {
      question: "Can I add links to booking confirmations or maps?",
      answer: "Yes, you can easily insert hyperlinks into your Google Doc itinerary. You can link directly to your flight confirmation email, your hotel's website, or a Google Maps location for easy access to all your important information."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Itinerary Templates for Google Docs"
        pageDescription="Organize your travel plans and enjoy a stress-free trip. Our free, easy-to-use itinerary templates for Google Docs help you map out every detail of your vacation or business trip."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Seamless Travel Through Smart Planning</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A well-planned itinerary is the secret to a smooth and enjoyable trip. It's your travel roadmap, consolidating all your important information—flight numbers, hotel confirmations, addresses, tour bookings, and daily schedules—into one accessible place. Having a clear itinerary reduces travel-day stress, helps you make the most of your time, and ensures you don't miss out on any planned activities. It's an essential tool for any traveler, from the weekend wanderer to the globetrotting adventurer.
            </p>
            <p>
              Our free itinerary templates for Google Docs are designed to make travel planning a breeze. We offer a variety of layouts, from simple daily schedules to comprehensive travel planners that include sections for budget tracking and packing lists. The templates are clean, organized, and incredibly easy to edit. Fill in your details, share it with your travel companions, and access it from any device with the Google Docs app.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
