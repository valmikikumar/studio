
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Wedding Guest List Templates for Google Sheets',
    description: 'Manage your wedding guest list with ease using our free, smart templates for Google Sheets. Track names, addresses, RSVPs, gifts, and more in one organized place.',
};


export default async function CategoryPage() {
  const categoryName = 'Wedding Guest Lists';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "Why use Google Sheets for a guest list?",
      answer: "Google Sheets is ideal because it's a powerful, collaborative spreadsheet. You can easily sort by name, table number, or RSVP status. You can get an instant, accurate count of your \"yes\" responses, and you can share it with your partner or family so everyone can contribute to gathering addresses."
    },
    {
      question: "Can this template help with sending invitations?",
      answer: "Yes. By collecting all your guests' mailing addresses in the template, you'll have a single, organized source of truth when it comes time to address your wedding invitations. It helps prevent mistakes and ensures no one is forgotten."
    },
    {
      question: "Does the template help with thank-you cards?",
      answer: "Absolutely. There is a column to record the gift received from each guest and a checkbox to mark when you've sent a thank-you note. This makes an often overwhelming post-wedding task much more manageable."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Wedding Guest List Templates"
        pageDescription="The ultimate tool for organizing your wedding guests. Our free Google Sheets templates help you manage contact info, track RSVPs, count meals, and even log thank-you notes, all in one place."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">Effortless Guest List Management</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Compiling and managing your wedding guest list is one of the biggest and most complex tasks in wedding planning. It's not just a list of names; it's a dynamic database that you'll use to address invitations, track RSVPs, plan your seating chart, and send thank-you cards. Keeping this information organized from the start is crucial for a smooth and stress-free planning process.
            </p>
            <p>
              Our free wedding guest list templates for Google Sheets are the perfect solution. Designed as a powerful spreadsheet, they provide all the columns you need to stay on top of every detail. Track household groups, contact information, invitation status, meal choices, gifts received, and whether a thank-you card has been sent. The spreadsheet format makes it easy to sort, filter, and get accurate headcounts, giving you a powerful tool to manage your guests from start to finish.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
