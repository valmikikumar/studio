
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: 'Free Recipe Templates for Google Docs - Printable & Editable',
  description: 'Organize your favorite recipes with our beautiful, free Google Docs recipe templates. Easy to edit, print, and share. Create your personal cookbook today!',
};

export default function CategoryPage() {
  const categoryName = 'Recipes';
  const category = categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    // Let's check subcategories
     for (const mainCategory of categories) {
      const subCategory = mainCategory.children?.find(c => c.name.toLowerCase() === categoryName.toLowerCase());
      if (subCategory) {
        break;
      }
    }
    if(!category) notFound();
  }

  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Recipe Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
          From family heirlooms to new culinary adventures, our free recipe templates for Google Docs help you organize your kitchen creations beautifully. Editable, printable, and easy to share—start building your personal cookbook today.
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
          <h2 className="text-3xl font-bold mb-4">Preserve and Share Your Culinary Heritage</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Food is more than just sustenance; it's a tapestry of memories, traditions, and love, woven through generations. Every family has its cherished recipes—the secret-ingredient chili, grandma's legendary apple pie, or the comforting soup that feels like a hug in a bowl. These recipes are treasures, but they are often scattered on faded index cards, scribbled in notebooks, or simply held in memory. Our collection of free recipe templates for Google Docs provides a beautiful and practical way to preserve these culinary legacies. By giving your recipes a structured, elegant home, you not only make them easier to use but also transform them into a cherished family heirloom that can be passed down and added to for years to come.
            </p>
            <p>
              Starting a recipe collection from scratch can feel overwhelming. You need a consistent format that is clear, easy to follow, and visually appealing. Our templates are designed to do just that. They provide a perfect framework with dedicated sections for ingredients, step-by-step instructions, prep time, cook time, and serving sizes. This organization is key to a successful cooking experience, ensuring you have all the necessary information at your fingertips. Forget deciphering cryptic handwriting or trying to recall a forgotten ingredient. With our templates, your recipes become clear, reliable guides for you and anyone you share them with, turning cooking from a chore into a joyous and seamless process.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">The Joy of a Beautifully Organized Recipe Collection</h3>
            <p>
              An organized recipe collection is a cook's best friend. It saves you time and reduces stress in the kitchen. When you can quickly find the recipe you're looking for, laid out in a clear and logical format, you can cook with confidence and creativity. Our templates help you build a uniform collection, whether you're creating a digital cookbook in your Google Drive or printing out pages for a physical binder. This consistency makes your collection easy to navigate and a pleasure to browse.
            </p>
            <p>
              Furthermore, a well-designed recipe card or page enhances the entire cooking experience. A beautiful layout can inspire you to try new dishes and bring a sense of occasion to your everyday meals. It’s also the perfect way to share your love of food with others. Imagine gifting a beautifully formatted collection of your favorite recipes to a child heading off to college, a newly married couple, or a friend who loves to cook. It’s a personal, thoughtful gift that is both practical and deeply meaningful. Our templates provide the polish and professionalism that turn a simple recipe into a special treasure.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">A Style for Every Kitchen: Diverse Recipe Templates</h3>
            <p>
              Just as every cook has their own style, every recipe collection should reflect a personal touch. Our library of recipe templates offers a wide variety of designs to match any aesthetic. For a charming, rustic feel, explore our templates with hand-drawn illustrations, kraft paper backgrounds, and classic farmhouse fonts. These are perfect for documenting wholesome, traditional family recipes. If your style is more modern and minimalist, you'll love our clean and simple templates that use bold typography, ample white space, and a sleek layout to keep the focus squarely on the food.
            </p>
            <p>
             We also offer vibrant and colorful templates that are perfect for everything from fun party appetizers to exotic international cuisine. These designs often incorporate playful graphics and bright color palettes to make your recipes pop. Whether you prefer a standard 4x6 recipe card format, a full-page layout for detailed instructions, or a multi-page cookbook style, you'll find a template that fits your needs. Each design is crafted to be not only beautiful but also highly readable and functional in a busy kitchen environment.
            </p>
            
            <h3 className="text-2xl font-bold mt-8 mb-4">Effortless Customization in Google Docs</h3>
            <p>
              The power of our templates lies in their seamless integration with Google Docs. You don't need to be a designer to create a stunning recipe book. Simply choose a template, make a copy in your Google Drive, and start personalizing. The text is fully editable, so you can type in your ingredients and instructions with ease. Add personal notes, tips for success, or the story behind the recipe to make it truly your own.
            </p>
            <p>
             You can also customize the look and feel. Change the color scheme to organize your recipes by course (e.g., blue for seafood, green for vegetarian), or select fonts that match your kitchen's decor. Easily insert photos of your finished dish to make the recipe even more enticing. The collaborative power of Google Docs means you can even create a community cookbook with friends or family, with everyone adding and editing their recipes in one shared document. When you're done, you can keep your cookbook digitally, or print the pages to create a beautiful, physical collection.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                      <AccordionTrigger className="text-lg font-bold">How do I access and use these recipe templates?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                         It’s simple! Just browse our collection, click on the recipe template you like, and it will open in Google Docs. From there, select "File" > "Make a copy" to save it to your personal Google Drive, where you can start adding your own recipes.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                      <AccordionTrigger className="text-lg font-bold">Can I add my own photos to the recipe templates?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          Absolutely! We encourage it. All our templates are fully customizable. You can easily insert your own food photos to make your recipes look delicious and personal. Just click to replace the placeholder images.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                      <AccordionTrigger className="text-lg font-bold">Are these templates suitable for printing?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          Yes, all our templates are designed to be printer-friendly. Whether you want to print on standard paper for a binder or on cardstock for recipe cards, the templates are formatted for high-quality results. Just go to "File" > "Print" in Google Docs.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                      <AccordionTrigger className="text-lg font-bold">Can I create a shared family cookbook with these templates?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                         Yes, that's a perfect use for them! Because they're in Google Docs, you can use the "Share" button to invite family members to view or edit the document. It's a wonderful way to collaboratively build a collection of your family's most cherished recipes in one place.
                      </AccordionContent>
                  </AccordionItem>
              </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
