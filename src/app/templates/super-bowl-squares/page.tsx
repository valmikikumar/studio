
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryPageLayout from '@/components/category-page-layout';
import { getTemplates } from '@/services/templateService';

export const metadata: Metadata = {
    title: 'Free Super Bowl Squares Templates for Google Docs & Sheets - Printable',
    description: 'Get ready for game day with our free, printable Super Bowl squares templates for Google Docs and Sheets. Easy to print and fill out for your party. The classic football party game!',
};


export default async function CategoryPage() {
  const categoryName = 'Super Bowl Squares';
  const categoryTemplates = await getTemplates(categoryName.toLowerCase().replace(/ /g, '-'));

  if (!categoryTemplates) {
    notFound();
  }

  const faqItems = [
    {
      question: "How do you play Super Bowl Squares?",
      answer: "1. Print the 10x10 grid. 2. Have guests write their name in one or more of the 100 squares (often for a small entry fee per square). 3. Once all squares are full, randomly draw numbers 0-9 for the columns (for one team) and 0-9 for the rows (for the other team). 4. A winner is determined at the end of the 1st, 2nd, 3rd, and 4th quarters. The winner is the person whose square corresponds to the last digit of each team's score. For example, if the score is AFC 17 - NFC 14, the person with the square for AFC 7 and NFC 4 wins."
    },
    {
      question: "When do you draw the numbers?",
      answer: "It is very important that you draw the numbers for the rows and columns *after* all the squares have been filled with names. This ensures the number assignments are completely random and fair."
    },
    {
      question: "Are the templates easy to print?",
      answer: "Yes. Our templates are designed on a standard letter-sized page and are very easy to print. Just open the Google Doc or Sheet and go to \"File\" > \"Print\"."
    }
  ];

  return (
    <CategoryPageLayout
        categoryName={categoryName}
        pageTitle="Free Super Bowl Squares Templates"
        pageDescription="Run the ultimate Super Bowl party game with our free and easy-to-use squares templates. Just print, pick your squares, and get ready for the big game."
        templates={categoryTemplates}
        faqItems={faqItems}
    >
        <div>
          <h2 className="text-3xl font-bold mb-4">The Easiest and Most Popular Party Game</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Super Bowl Squares is a classic party game that makes watching the big game exciting for everyone, even those who aren't die-hard football fans. It's a game of pure chance, making it fun and fair for all participants. The concept is simple: a 10x10 grid, where each row and column is randomly assigned a number from 0 to 9 after all the squares have been claimed. These numbers correspond to the last digit of each team's score at the end of each quarter.
            </p>
            <p>
              Our free Super Bowl squares templates for Google Docs and Sheets make setting up the game a snap. We provide a clean, printable 10x10 grid. All you have to do is print it out, have your party guests write their names in the squares they choose, and then randomly draw the numbers for the axes. It's the perfect, no-fuss addition to any Super Bowl party.
            </p>
          </div>
        </div>
    </CategoryPageLayout>
  );
}
