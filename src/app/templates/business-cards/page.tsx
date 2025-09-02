
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function CategoryPage() {
  const categoryName = 'Business Cards';
  const category = categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    notFound();
  }

  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Business Card Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Make a memorable first impression with our professionally designed business card templates for Google Docs. Whether you're a freelancer, a small business owner, or a corporate professional, our free, customizable templates will help you create a card that truly represents your brand.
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
          <h2 className="text-3xl font-bold mb-4">The Power of a Professional Business Card</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In an increasingly digital world, the business card remains a vital tool for networking and brand building. It's often the first tangible piece of your brand that a potential client or partner receives, making it a critical component of your professional identity. A well-designed business card does more than just provide contact information; it communicates your brand's values, style, and professionalism at a glance. It's a physical reminder of your interaction, a pocket-sized billboard for your business that can leave a lasting impact long after a meeting has ended.
            </p>
            <p>
              Creating a distinctive business card, however, can be a challenge. It requires a keen eye for design, an understanding of branding principles, and often, proficiency in complex design software. This is where our Google Docs business card templates provide an invaluable advantage. We offer a diverse collection of templates that are not only visually striking but also incredibly easy to customize. By leveraging our templates, you can create a high-quality, professional business card in minutes, allowing you to focus on building connections rather than struggling with design tools.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why Your Business Card is Your Ultimate Networking Tool</h3>
            <p>
              A business card is a direct and personal form of marketing. Handing someone your card creates a moment of connection that digital exchanges can't replicate. It shows preparedness and professionalism, signaling that you are serious about your business. Unlike a digital contact, a physical card can't be easily deleted or lost in a cluttered inbox. It serves as a constant, subtle reminder of your services, keeping your brand top-of-mind.
            </p>
            <p>
              Moreover, the design and quality of your card speak volumes. A flimsy card with a generic design can suggest a lack of attention to detail, while a sturdy, thoughtfully designed card can convey confidence and quality. It's an opportunity to differentiate yourself from the competition. A unique business card can be a conversation starter, breaking the ice and making your introduction more memorable. It's a small investment that can yield significant returns in building a strong professional network.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">A Style for Every Professional: Our Template Collection</h3>
            <p>
              We recognize that every professional and every brand is unique. That's why our collection of business card templates is incredibly diverse. For the corporate world, we offer classic and elegant designs that emphasize clarity and professionalism. These templates often feature clean lines, traditional fonts, and a structured layout perfect for conveying authority and trustworthiness. For creatives, entrepreneurs, and tech startups, we have modern and minimalist templates that play with bold typography, creative layouts, and vibrant color schemes to capture a forward-thinking and innovative spirit.
            </p>
            <p>
              You'll also find industry-specific designs tailored for fields like real estate, photography, and hospitality, among others. Whether you need a standard horizontal card, a contemporary vertical layout, or even a square format, our library has you covered. Each template is designed to be a starting point, a foundation upon which you can build a card that is a true reflection of your personal brand.
            </p>
            
            <h3 className="text-2xl font-bold mt-8 mb-4">Effortless Customization with Google Docs</h3>
            <p>
              The greatest benefit of our templates is their seamless integration with Google Docs. Forget expensive and complicated design software. With our templates, all you need is a Google account to start creating. Choose a design you love, and it opens directly in Google Docs, ready for your personal touch. Easily change the color scheme to match your company's branding, select fonts that reflect your style, and, most importantly, add your logo and contact details.
            </p>
            <p>
              The intuitive nature of Google Docs means you can experiment with different layouts, add QR codes to link to your portfolio or website, and even collaborate with a colleague on the design in real-time. Once your masterpiece is complete, you can download it as a high-resolution, print-ready PDF. Our templates are formatted to standard business card sizes, ensuring a perfect print every time, whether you're printing at home or using a professional service.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-bold text-lg mb-2">How do I use these business card templates?</h4>
                        <p className="text-muted-foreground">
                            It's simple! Browse our collection, click on your favorite design, and choose "File" > "Make a copy" in Google Docs. The template is now yours to edit in your personal Google Drive.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I add my own logo?</h4>
                        <p className="text-muted-foreground">
                            Absolutely. All our templates are designed for easy customization. You can insert your logo, change text, and adjust colors to perfectly align with your brand identity.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Are the templates set up for professional printing?</h4>
                        <p className="text-muted-foreground">
                            Yes, our templates are designed using standard business card dimensions and are suitable for professional printing. We recommend exporting your final design as a PDF for the best quality. Always check with your printer for any specific requirements like bleed or crop marks.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I create a double-sided business card?</h4>
                        <p className="text-muted-foreground">
                            Yes. Many of our templates include designs for both the front and back of the card. If a template is single-sided, you can easily duplicate the page in Google Docs to create a corresponding back design.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
