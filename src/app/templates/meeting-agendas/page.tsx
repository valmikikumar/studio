
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Meeting Agenda Templates for Google Docs - Professional & Editable',
    description: 'Streamline your meetings with our free, professional Google Docs meeting agenda templates. Fully editable, printable, and designed for efficiency. Lead effective meetings today!',
};


export default async function CategoryPage() {
  const categoryName = 'Meeting Agendas';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do I access and use these agenda templates?",
      answer: "Simply click on the template you like, and it will open in Google Docs. From there, you can click \"File\" > \"Make a copy\" to save it to your own Google Drive. Then you can start editing it right away."
    },
    {
      question: "Can I share the agenda with my team for collaboration?",
      answer: "Absolutely! Google Docs is built for collaboration. Once you have your copy of the template, you can use the \"Share\" button in the top right corner to invite your team members to view, comment on, or edit the agenda in real-time."
    },
    {
      question: "Are these templates suitable for virtual meetings?",
      answer: "Yes, they are perfect for both in-person and virtual meetings. You can easily share your screen to display the agenda during a video conference or share the link in the chat for everyone to follow along. Having a clear agenda is even more critical in a remote setting to keep everyone engaged and focused."
    },
    {
      question: "Is it possible to print the agendas?",
      answer: "Yes, all our templates are designed to be printer-friendly. You can print your agenda directly from Google Docs by going to \"File\" > \"Print\". The templates are formatted to fit standard paper sizes for a professional-looking hard copy."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Meeting Agenda Templates for Google Docs"
        pageDescription="Streamline your meetings and keep everyone on the same page with our professionally designed agenda templates for Google Docs. Whether you're organizing a team meeting, a corporate event, or a personal project, our free, editable, and printable templates will help you stay organized and focused."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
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
    </CategoryPageLayout>
  );
}
