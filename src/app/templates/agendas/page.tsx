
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
    title: 'Free Agenda Templates for Google Docs - Professional & Editable',
    description: 'Lead effective meetings with our free, professional Google Docs agenda templates. Fully editable and printable. Perfect for team meetings, board meetings, and more.',
};


export default function CategoryPage() {
  const categoryName = 'Agendas';
  const category = categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    notFound();
  }

  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Agenda Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Streamline your meetings and keep everyone on the same page with our professionally designed agenda templates for Google Docs. Whether you're organizing a team meeting, a corporate event, or a personal project, our free, editable, and printable templates will help you stay organized and focused.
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
          <h2 className="text-3xl font-bold mb-4">The Ultimate Guide to Effective Meeting Agendas</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In the fast-paced world of modern business, effective meetings are the cornerstone of productivity and collaboration. A well-structured meeting can drive projects forward, foster innovation, and ensure alignment across teams. At the heart of every successful meeting is a clear, concise, and actionable agenda. An agenda is more than just a list of topics; it's a roadmap that guides the conversation, allocates time efficiently, and sets clear expectations for all participants. Without one, meetings can easily derail, wasting valuable time and resources. This is where our comprehensive collection of Google Docs agenda templates comes in, designed to bring structure, clarity, and professionalism to your meetings.
            </p>
            <p>
              Our agenda templates are crafted to cater to a wide array of needs, from formal board meetings to casual team huddles. They provide a solid framework that you can easily adapt to your specific requirements. By using a template, you eliminate the need to start from scratch, saving you time and ensuring that no critical component is overlooked. Each template is designed with a focus on usability and aesthetics, ensuring that your agendas are not only functional but also visually appealing. This attention to detail reflects a high level of professionalism and signals to participants that their time is valued.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why a Well-Crafted Agenda is Non-Negotiable</h3>
            <p>
              An agenda serves several critical functions. Firstly, it provides a clear purpose for the meeting. When participants know what will be discussed, they can come prepared with relevant information, ideas, and questions. This preparation is key to a productive discussion. Secondly, an agenda helps with time management. By allocating specific time slots to each topic, you can ensure that the meeting stays on track and that all important items are covered. This is particularly crucial for longer or more complex meetings where the risk of veering off-topic is high.
            </p>
            <p>
              Thirdly, an agenda promotes accountability. By listing action items and assigning responsibilities, an agenda transforms a discussion into a set of concrete tasks with clear ownership. This ensures that decisions made during the meeting are followed up on and implemented. Finally, a shared agenda fosters inclusivity. It gives all participants an equal opportunity to contribute and ensures that the conversation is not dominated by a few individuals. This collaborative approach leads to better decision-making and a stronger sense of team cohesion.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">How do I access and use these agenda templates?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Simply click on the template you like, and it will open in Google Docs. From there, you can click "File" > "Make a copy" to save it to your own Google Drive. Then you can start editing it right away.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Can I share the agenda with my team for collaboration?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely! Google Docs is built for collaboration. Once you have your copy of the template, you can use the "Share" button in the top right corner to invite your team members to view, comment on, or edit the agenda in real-time.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Are these templates suitable for virtual meetings?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they are perfect for both in-person and virtual meetings. You can easily share your screen to display the agenda during a video conference or share the link in the chat for everyone to follow along. Having a clear agenda is even more critical in a remote setting to keep everyone engaged and focused.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-lg font-bold">Is it possible to print the agendas?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, all our templates are designed to be printer-friendly. You can print your agenda directly from Google Docs by going to "File" > "Print". The templates are formatted to fit standard paper sizes for a professional-looking hard copy.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
