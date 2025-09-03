

"use client";

import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { useEffect, useState } from 'react';
import type { Template } from '@/lib/types';
import TemplateFilters from '@/components/template-filters';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import MobileCategoryNav from '@/components/mobile-category-nav';
import { getTemplates } from '@/services/templateService';
import { Skeleton } from '@/components/ui/skeleton';


export default function TemplatesPage() {
  const [allTemplates, setAllTemplates] = useState<Template[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const templatesFromDb = await getTemplates();
        setAllTemplates(templatesFromDb);
        setFilteredTemplates(templatesFromDb);
      } catch (error) {
        console.error("Failed to fetch templates:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
         Use free and easily editable online templates for Google Docs. Created with love by amazing artists and professional designers. The templates we provide can be used for free for business, educational and personal purposes. Open gdoc template in Google Docs or Google Sheets, edit and print or share digitally. You can also download the template and edit it in Microsoft Word or macOS Pages.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <aside className="hidden lg:block lg:col-span-1">
          <CategorySidebar categories={categories} />
        </aside>

        <main className="lg:col-span-4">
           <div className="lg:hidden mb-6">
              <MobileCategoryNav categories={categories} />
           </div>
           <TemplateFilters
            templates={allTemplates}
            onFilterChange={setFilteredTemplates}
          />
           {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-[400px] w-full" />
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                </div>
              ))}
            </div>
          ) : (
            <TemplateGrid templates={filteredTemplates} />
          )}
        </main>
      </div>

       <section className="mt-16 text-left space-y-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">A Universe of Possibilities with Free Templates</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a world that moves at lightning speed, efficiency and professionalism are paramount. Whether you're a business owner aiming to impress clients, a teacher striving to engage students, or an individual organizing your personal life, having the right tools can make all the difference. Our comprehensive library of free templates for Google Docs, Sheets, and Slides is your ultimate resource for creating high-quality documents without the hassle. We believe that everyone deserves access to great design, which is why we've collaborated with talented artists and professional designers to bring you a collection that is as diverse as it is beautiful.
            </p>
            <p>
              The power of a good template lies in its ability to provide a solid foundation. It saves you from the intimidating blank page, offering a professionally structured layout that you can build upon. This not only saves precious time but also ensures a polished and consistent look across all your documents. From intricate resumes that catch a recruiter's eye to detailed business plans that secure funding, our templates are designed to meet a vast array of needs. They are fully editable, giving you the creative freedom to infuse your own brand, style, and content, making each document uniquely yours.
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Why Choose Google Docs Templates?</h2>
          <p className="text-muted-foreground">
            Google Docs has revolutionized the way we create and collaborate. Its cloud-based nature means you can access and edit your documents from anywhere, on any device. Our templates harness this power, providing a seamless experience whether you're working from your desktop at home, on a tablet during your commute, or on your phone for last-minute changes. The real-time collaboration features are a game-changer for teams, allowing multiple users to work on the same document simultaneously, streamlining feedback and approval processes.
          </p>
        </div>
         <div>
          <h2 className="text-2xl font-bold mb-4">Beyond Docs: Templates for Sheets and Slides</h2>
          <p className="text-muted-foreground">
           While "Docs" is in our name, our collection extends to Google Sheets and Slides, covering all your productivity needs. Manage your finances with our intuitive budget templates for Sheets, track complex projects with our Gantt charts, or organize data with our pre-formatted lists. When it's time to present, our Slides templates offer a wide range of designs, from sleek corporate pitch decks to creative portfolios, ensuring your message is delivered with impact and visual flair.
          </p>
        </div>
        
        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-lg font-bold">Are all the templates on this site truly free?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes, the vast majority of our templates are completely free for both personal and commercial use. We believe in providing accessible, high-quality resources to everyone. We may offer premium templates with more advanced features in the future, but our core collection will always remain free.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-lg font-bold">How do I edit a template?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    It's simple. When you click on a template, you'll be taken to a page where you can "Use this template". This will open the document in Google Docs/Sheets/Slides. From there, you must go to "File" > "Make a copy" to save it to your own Google Drive. Once copied, it's yours to edit as much as you wish.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-lg font-bold">Can I use these templates with Microsoft Office or Apple Pages?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                   Absolutely. Once you have made a copy of the template in your Google Drive, you can go to "File" > "Download" and choose your desired format, such as Microsoft Word (.docx) for documents, Excel (.xlsx) for spreadsheets, or PowerPoint (.pptx) for presentations. You can then edit them offline in your preferred software.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
