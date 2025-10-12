
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Class Schedule Templates for Google Docs - Student & Teacher',
    description: 'Organize your semester with our free, printable class schedule templates for Google Docs. Perfect for students and teachers. Easy to edit and color-code.',
};


export default async function CategoryPage() {
  const categoryName = 'Class Schedules';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I edit the class schedule template?",
      answer: "After you make a copy in Google Docs, just click inside any of the table cells to type in your class names, times, and locations. You can use the toolbar to change font sizes, colors, and highlight cells to color-code your different subjects."
    },
    {
      question: "Are these templates good for both college and high school?",
      answer: "Yes, they are designed to be versatile. The weekly grid format works perfectly for both high school bell schedules and college course schedules. You can adapt them to any kind of class timing."
    },
    {
      question: "Can I print my schedule?",
      answer: "Absolutely. All templates are formatted for standard paper sizes, making them easy to print. A printed schedule is great for posting in your locker, on your fridge, or keeping in the front of your school binder."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Class Schedule Templates for Google Docs"
        pageDescription="Stay on top of your coursework and manage your time effectively. Our free, editable class schedule templates for Google Docs help students and teachers stay organized throughout the semester."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Ace Your Semester with an Organized Schedule</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A successful school year starts with organization. Juggling multiple classes, assignments, and extracurricular activities can be overwhelming. A class schedule is a simple but essential tool for managing your time and reducing stress. It provides a clear, at-a-glance overview of your entire week, helping you know where you need to be and when. For students, it ensures you never miss a class. For teachers, it's perfect for mapping out your teaching week and displaying it for your students.
            </p>
            <p>
              Our free class schedule templates for Google Docs make it easy to create a clean, organized, and visually appealing schedule. We offer a variety of layouts, from simple weekly grids to more detailed daily planners. They are fully editable, so you can color-code your subjects, add classroom numbers and teacher names, and customize it to fit your unique academic life. Print it out for your binder or keep it saved in your Google Drive for access on any device.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
