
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
    title: 'Free Newsletter Templates for Google Docs - Business, School & More',
    description: 'Engage your audience with our free, professional newsletter templates for Google Docs. Perfect for businesses, schools, clubs, and classrooms. Easy to edit, print, and share.',
};


export default function CategoryPage() {
  const categoryName = 'Newsletters';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Newsletter Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Keep your community informed and engaged. Our stylish and easy-to-use newsletter templates for Google Docs are perfect for sharing updates, news, and stories. Free, customizable, and ready to print or email.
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
          <h2 className="text-3xl font-bold mb-4">Connecting Your Community, One Story at a Time</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A newsletter is a fantastic way to build and maintain a connection with your audience. Whether you're a business communicating with customers, a teacher updating parents, or a club leader sharing news with members, a newsletter keeps everyone in the loop. It's a platform to share important announcements, celebrate achievements, and tell compelling stories that strengthen your community and reinforce your message.
            </p>
            <p>
              Designing a newsletter that is both informative and visually appealing can be a challenge. Our free newsletter templates for Google Docs solve this problem. We offer a variety of layouts with professional designs that include columns, image placeholders, and stylish headers. Simply choose a template, add your content, and you'll have a publication-quality newsletter ready to share, without needing any design experience.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I use these templates for email newsletters?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes. After you finish designing your newsletter in Google Docs, you can download it as a PDF and attach it to an email. For embedding directly into an email body, it's best to copy and paste the content, but be aware that formatting might vary slightly across different email clients.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do I change the images in the template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            It's easy! Just click on a placeholder image in the template. Then, from the toolbar, select "Replace image" and choose to upload a photo from your computer. You can then crop and adjust the image as needed.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are these templates suitable for classroom and school newsletters?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely! We have many designs that are perfect for school and classroom settings. They're a great way for teachers to keep parents updated on class activities, upcoming events, and student achievements.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
