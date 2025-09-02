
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
    title: 'Free Planner Templates for Google Docs - Daily, Weekly, Monthly',
    description: 'Organize your life with our free, printable planner templates for Google Docs. Find daily, weekly, and monthly formats to manage your schedule, tasks, and goals. Easy to edit and customize.',
};


export default function CategoryPage() {
  const categoryName = 'Planners';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Planner Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Take control of your schedule and boost your productivity. Our free, beautifully designed planner templates help you organize your daily, weekly, and monthly goals. Printable and easy to use in Google Docs.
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
          <h2 className="text-3xl font-bold mb-4">Plan Your Way to Productivity and Peace of Mind</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a fast-paced world, a planner is your personal command center. It's a space to declutter your mind, prioritize your tasks, and set clear intentions for your time. Using a planner helps you move from being reactive to proactive, giving you control over your schedule rather than letting your schedule control you. Whether you're managing work projects, academic deadlines, or personal appointments, a good planner is the key to reducing stress and achieving your goals.
            </p>
            <p>
              Our collection of free planner templates for Google Docs offers something for every planning style. Choose from daily planners with hour-by-hour schedules, weekly planners for a bird's-eye view of your week, or monthly planners for long-term goal setting. Each template is thoughtfully designed to be both functional and inspiring. They are easy to edit, print, and integrate into your daily routine.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Can I use these planners digitally on my tablet or computer?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes, they work wonderfully for digital planning. You can type directly into the Google Docs template, check off to-do list items, and keep your planner saved in your Google Drive to access from any device.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">Are the planner templates dated?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Most of our templates are undated, which means you can use them year after year. You can easily fill in the dates yourself, giving you maximum flexibility.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I print the planners to use in a physical binder?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Absolutely. All of our planner templates are designed in standard paper sizes (like US Letter) and are perfect for printing. You can print out a week or a month at a time to use in your favorite binder or clipboard.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
