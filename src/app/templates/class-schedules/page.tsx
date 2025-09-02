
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
    title: 'Free Class Schedule Templates for Google Docs - Student & Teacher',
    description: 'Organize your semester with our free, printable class schedule templates for Google Docs. Perfect for students and teachers. Easy to edit and color-code.',
};


export default function CategoryPage() {
  const categoryName = 'Class Schedules';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Class Schedule Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Stay on top of your coursework and manage your time effectively. Our free, editable class schedule templates for Google Docs help students and teachers stay organized throughout the semester.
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

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I edit the class schedule template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            After you make a copy in Google Docs, just click inside any of the table cells to type in your class names, times, and locations. You can use the toolbar to change font sizes, colors, and highlight cells to color-code your different subjects.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are these templates good for both college and high school?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are designed to be versatile. The weekly grid format works perfectly for both high school bell schedules and college course schedules. You can adapt them to any kind of class timing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I print my schedule?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. All templates are formatted for standard paper sizes, making them easy to print. A printed schedule is great for posting in your locker, on your fridge, or keeping in the front of your school binder.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
