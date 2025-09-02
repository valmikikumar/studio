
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
    title: 'Free Budget Templates for Google Docs & Sheets - Easy & Printable',
    description: 'Take control of your finances with our free, easy-to-use budget templates for Google Docs and Sheets. Track income, expenses, and savings. Perfect for personal, family, and business budgets.',
};


export default function CategoryPage() {
  const categoryName = 'Budgets';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Budget Templates for Google Docs & Sheets</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Achieve your financial goals with our versatile and user-friendly budget templates. Designed for Google Docs and Sheets, our free templates make it simple to track your spending, manage your savings, and take control of your financial future.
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
          <h2 className="text-3xl font-bold mb-4">Master Your Money with Smart Budgeting</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Financial empowerment begins with a clear understanding of where your money is going. A budget is the most powerful tool for gaining this clarity, transforming financial chaos into an organized plan. It allows you to track your income and expenses, identify spending habits, and make informed decisions that align with your long-term goals. Whether you're saving for a down payment, paying off debt, or simply aiming for financial stability, a well-maintained budget is your roadmap to success.
            </p>
            <p>
              Our free budget templates for Google Docs and Sheets are designed to simplify the process. We offer a variety of formats, from simple monthly budgets to detailed expense trackers, all created to be intuitive and easy to use. No complex software or financial expertise required. Just choose a template, link it to your Google account, and start your journey toward financial wellness.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-bold">Which is better for budgeting: Google Docs or Google Sheets?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            For most budgeting purposes, Google Sheets is the superior choice. Its spreadsheet format is perfect for calculations, formulas, and creating charts to visualize your spending. Our Google Sheets templates come with pre-built formulas to automatically calculate totals for you. Google Docs can be useful for simpler, list-based budgets.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-bold">How do I customize a budget template?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Once you make a copy of the template in your Google Drive, it's fully yours to edit. You can change category names (e.g., from "Groceries" to "Food & Dining"), add new rows for specific expenses, and adjust the color scheme to your liking.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-lg font-bold">Can I share my budget with a partner or family member?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            Yes! That's a huge advantage of using Google's platform. You can use the "Share" button to give your partner or family members access to view or edit the budget worksheet, making it easy to manage household finances together in real-time.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
