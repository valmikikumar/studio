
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
    title: 'Exquisite Wedding Menu Templates for Google Docs - Free & Editable',
    description: 'Design a beautiful wedding menu with our free Google Docs templates. Choose from elegant, modern, and classic designs. Fully customizable and printable.',
};


export default function CategoryPage() {
  const categoryName = 'Wedding Menus';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Exquisite Wedding Menu Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Set the tone for your wedding feast with our beautifully designed menu templates. From elegant and classic to modern and chic, our free, fully-customizable Google Docs templates will delight your guests and perfectly complement your wedding decor.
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
          <h2 className="text-3xl font-bold mb-4">The Art of the Wedding Menu</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Your wedding menu is more than just a list of dishes; it's an integral part of your wedding stationery and a key element in creating a cohesive and memorable dining experience for your guests. A thoughtfully designed menu not only informs attendees about the culinary delights to come but also serves as a beautiful piece of decor on your reception tables. It reflects the style and theme of your wedding, enhances the table setting, and builds anticipation for the meal. Crafting the perfect menu, however, can add to the long list of wedding planning tasks. That's where our stunning collection of Google Docs wedding menu templates comes in, offering a simple yet elegant solution.
            </p>
            <p>
              Our curated selection of wedding menu templates provides a wide range of designs to suit any wedding theme, from rustic outdoor celebrations to glamorous black-tie affairs. Each template is professionally designed to combine beautiful typography, elegant layouts, and artistic elements, ensuring your menu is as exquisite as the food you're serving. By using our templates, you can easily create a high-end, custom-looking menu without the designer price tag. This allows you to focus on the delicious details of your feast, knowing your menu presentation is already taken care of.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why a Beautiful Menu Matters</h3>
            <p>
              A wedding menu plays a crucial role in the guest experience. For guests with dietary restrictions or allergies, a clear menu is essential, allowing them to know what they can and cannot eat. It's a practical piece of information that shows consideration for your guests' needs. Beyond its functional purpose, the menu is a vital part of your wedding's aesthetic. It ties together the elements of your table decor, such as the centerpieces, linens, and place cards, creating a polished and unified look.
            </p>
            <p>
              Furthermore, a beautifully printed menu becomes a cherished keepsake for you and your guests. Many attendees love to take menus home as a memento of the special day, reminding them of the wonderful celebration and the delicious meal they enjoyed. It's a small detail that adds a significant touch of sophistication and thoughtfulness, elevating the overall perception of your event and making your guests feel truly special.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                      <AccordionTrigger className="text-lg font-bold">How do I use these wedding menu templates?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          Simply find a design you love, click on it, and select "File" > "Make a copy" in Google Docs. The template will be saved to your Google Drive, where you can edit it with your own menu details.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                      <AccordionTrigger className="text-lg font-bold">Can I match the menu to my wedding invitations?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          Absolutely. Our templates are fully customizable. You can adjust the colors, fonts, and graphical elements to coordinate with your existing wedding stationery for a cohesive look.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                      <AccordionTrigger className="text-lg font-bold">What's the best way to print the menus?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          For the best results, we recommend printing on a high-quality cardstock. You can download your finished menu as a PDF and print it at home or send it to a local or online print shop for a professional finish. Be sure to check paper weight and texture options to best match your wedding's style.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                      <AccordionTrigger className="text-lg font-bold">Can I create different menu versions for guests with dietary needs?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                          Yes. Once you have your main menu design, you can easily create variations. Simply duplicate the file and edit the text to create special menus for vegetarian, gluten-free, or other dietary requirements. You can then place these specific menus at the appropriate place settings.
                      </AccordionContent>
                  </AccordionItem>
              </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
