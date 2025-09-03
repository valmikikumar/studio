
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import { getTemplates } from '@/services/templateService';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free Brochure Templates for Google Docs',
    description: 'Elevate your marketing and communication efforts with our stunning collection of brochure templates for Google Docs. Perfect for businesses, events, and educational purposes, our free, fully-editable templates are designed to make a lasting impression.',
};

export default async function CategoryPage() {
  const categorySlug = 'brochures';
  const categoryTemplates = await getTemplates(categorySlug);
  const categoryName = 'Brochures';

  if (!categoryTemplates) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Brochure Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Elevate your marketing and communication efforts with our stunning collection of brochure templates for Google Docs. Perfect for businesses, events, and educational purposes, our free, fully-editable templates are designed to make a lasting impression.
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
          <h2 className="text-3xl font-bold mb-4">Crafting Compelling Brochures with Ease</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In a digital-first world, a well-designed physical brochure remains a powerful tool for storytelling and brand promotion. It offers a tangible connection with your audience that screens cannot replicate. A great brochure captures attention, communicates key information clearly, and persuades the reader to take action. However, creating a professional-looking brochure from scratch can be a daunting and time-consuming task, often requiring specialized design skills and software. This is where our professionally crafted Google Docs brochure templates come to the rescue, providing an accessible and effective solution for everyone.
            </p>
            <p>
              Our extensive library of brochure templates covers a vast range of styles and purposes. Whether you need a sleek corporate tri-fold, a vibrant event bi-fold, or an informative real estate flyer, we have a design that fits your needs. Each template is meticulously designed by professionals to ensure a perfect balance of aesthetics and functionality. By starting with one of our templates, you can bypass the complex design process and focus on what truly matters: your content. This not only saves you significant time and effort but also guarantees a polished, high-quality result that will impress your audience.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">The Enduring Impact of a Well-Made Brochure</h3>
            <p>
              A brochure is a versatile marketing asset. It can serve as a detailed product guide, a company introduction, a program for an event, or a menu for a restaurant. Its primary function is to distill complex information into an easily digestible and visually engaging format. A successful brochure guides the reader through a narrative, using a combination of compelling text, striking images, and strategic layout to hold their interest. It’s an opportunity to showcase your brand's personality and professionalism in a format that your audience can take with them, refer back to, and share with others.
            </p>
            <p>
              Furthermore, a brochure builds credibility. A high-quality, professionally designed piece of literature signals that your business is established, trustworthy, and pays attention to detail. It provides essential information that potential customers can review at their leisure, helping them make informed decisions. In an age of fleeting digital ads, the permanence of a brochure can make your message more memorable and impactful, driving brand recognition and customer loyalty.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">A Template for Every Occasion</h3>
            <p>
              Our collection is designed to be as diverse as your needs. We offer classic tri-fold brochure templates that are perfect for corporate presentations, providing ample space for text and images in a structured format. For a simpler, more direct approach, our bi-fold templates are ideal for event programs, product sheets, or service menus. We also provide templates for more specific use cases, such as travel brochures with captivating imagery, real estate brochures with property details and floor plans, and non-profit brochures designed to inspire action and support.
            </p>
            <p>
             Each design is created with a target audience in mind. You'll find modern, minimalist designs for tech startups and creative agencies, as well as more traditional and elegant layouts for established institutions and formal events. The thoughtful use of typography, color palettes, and white space in each template ensures readability and visual appeal, helping your message resonate effectively with your intended audience.
            </p>
            
            <h3 className="text-2xl font-bold mt-8 mb-4">Seamless Customization in Google Docs</h3>
            <p>
              The beauty of our templates lies in their simplicity and flexibility, powered by Google Docs. You don't need to be a graphic designer to create a beautiful brochure. Simply choose a template, and it will open directly in Google Docs, ready for you to customize. You have complete creative control to modify colors, fonts, and layouts to perfectly match your brand's identity.
            </p>
            <p>
              Easily replace placeholder text with your own compelling copy, and drag and drop your own images to create a truly unique piece. The collaborative nature of Google Docs also means you can work with your team in real-time, gathering feedback and making edits together seamlessly. Once you're satisfied with your design, you can download it as a print-ready PDF or share it digitally, making distribution effortless.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-bold text-lg mb-2">How do I start editing a brochure template?</h4>
                        <p className="text-muted-foreground">
                           It's easy! Just browse our collection, click on the brochure design you like, and then select "File" > "Make a copy" in Google Docs. This saves the template to your personal Google Drive, and you can begin editing immediately.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I add my company's logo and branding?</h4>
                        <p className="text-muted-foreground">
                            Of course. All our templates are fully customizable. You can easily insert your logo, change the color scheme to match your brand palette, and select fonts that align with your company's style guide.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Are the templates print-ready?</h4>
                        <p className="text-muted-foreground">
                            Yes, they are. Our templates are designed with standard brochure dimensions and print layouts in mind. Once you've finished customizing, you can save the file as a PDF for high-quality printing. We recommend checking with your print shop for any specific requirements they may have.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I use these templates for digital distribution?</h4>
                        <p className="text-muted-foreground">
                            Absolutely. You can share your finished brochure as a Google Doc link, export it as a PDF to email to clients, or embed it on your website. They are perfect for both print and digital marketing campaigns.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
