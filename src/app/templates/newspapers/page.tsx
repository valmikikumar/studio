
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
    title: 'Free Newspaper Templates for Google Docs - School & Classroom',
    description: 'Create authentic-looking newspapers with our free, editable templates for Google Docs. Perfect for school projects, classroom activities, and fun events. Easy to customize and print.',
};


export default function CategoryPage() {
  const categoryName = 'Newspapers';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Newspaper Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Extra! Extra! Create your own custom newspaper with our fun and easy-to-use templates. Perfect for school projects, family announcements, or themed party invitations. Fully editable in Google Docs.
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
          <h2 className="text-3xl font-bold mb-4">Tell Your Story, Newspaper Style</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              There's something special about the classic look of a newspaper. It's a format that conveys importance and tells a story in a unique, structured way. Creating a newspaper is a fantastic project for students learning about journalism and layout design, and it's also a wonderfully creative way to make a special announcement, create a party invitation, or celebrate a milestone like a birthday or anniversary.
            </p>
            <p>
              Our free newspaper templates for Google Docs make it incredibly easy to become your own editor-in-chief. We've designed a variety of classic newspaper layouts, complete with headlines, columns, and placeholders for images. All you have to do is write your articles and add your photos. The templates handle the complex formatting, so you can focus on creating fun and engaging content for your very own publication.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Are these templates good for a school project?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            They are perfect for school projects! Students can use them for history assignments (creating a paper from a specific time period), language arts (writing their own news stories), or group projects. They make learning interactive and fun.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do I add my own articles and pictures?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            The templates are set up with placeholder text and images. Simply click on the text to replace it with your own writing. To replace an image, click on it and select "Replace image" from the toolbar to upload your own picture.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I change the name of the newspaper?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Of course. The newspaper title (the masthead) is a fully editable text box. You can change it to anything you like, such as "The Smith Family Times" or "Lincoln Elementary News."
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
