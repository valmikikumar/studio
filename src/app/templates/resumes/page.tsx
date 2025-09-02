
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
  title: 'Free Resume Templates for Google Docs - Professional & Editable',
  description: 'Instantly create a job-winning resume with our free, professional Google Docs resume templates. Fully editable, ATS-friendly, and designed for all career levels. Start now!',
};


export default function CategoryPage() {
  const categoryName = 'Resumes';
  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  if (!categoryTemplates || categoryTemplates.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Resume Google Docs Templates</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
          Craft a standout resume in minutes with our collection of professionally designed Google Docs templates. Free, easy to edit, and built to impress recruiters. Whether you're a recent graduate or a seasoned professional, find the perfect design to land your dream job.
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
          <h2 className="text-3xl font-bold mb-4">Unlock Your Career Potential with the Perfect Resume</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In today's competitive job market, your resume is your single most important tool. It’s the first impression you make on a potential employer, a one-page summary of your skills, experience, and potential. A well-crafted resume can open doors to interviews and opportunities, while a poorly constructed one can get lost in the digital shuffle. Crafting a compelling resume requires more than just listing your job history; it requires strategic thinking, clear communication, and a professional presentation that captures attention instantly. This is where the power of a well-designed template becomes indispensable. Our extensive collection of free resume templates for Google Docs is here to provide that crucial foundation, empowering you to create a document that is not only professional and polished but also a true reflection of your personal brand.
            </p>
            <p>
              Creating a resume from a blank page can be a formidable task. You have to worry about formatting, font choices, section alignment, and overall readability—all before you even start writing the content. Our Google Docs templates eliminate these hurdles. Designed by professionals with a deep understanding of what recruiters and hiring managers look for, each template provides a clear, effective structure. This allows you to bypass the tedious design phase and concentrate on what's most important: articulating your accomplishments and qualifications. By leveraging a professional design, you ensure your resume is easy to read, visually appealing, and capable of passing the crucial "six-second test" where a recruiter makes an initial judgment.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why a Professional Resume Template is a Game-Changer</h3>
            <p>
              A resume template does more than just make your document look good; it provides a strategic framework for your content. It ensures consistency in formatting, which is critical for a professional appearance. Headers, bullet points, and spacing are all pre-formatted to create a clean, organized layout that guides the reader's eye through the document logically. This structure is not just about aesthetics; it’s about making your resume as effective as possible.
            </p>
            <p>
             Crucially, many of our templates are designed to be Applicant Tracking System (ATS) friendly. ATS software is used by a vast majority of companies to scan and filter resumes before they ever reach human eyes. This software looks for specific keywords and formats. If your resume isn't formatted correctly, it might be automatically rejected, regardless of your qualifications. Our ATS-optimized templates use standard fonts and simple layouts to ensure that the software can accurately parse your information, significantly increasing your chances of making it to the next stage of the hiring process. A professionally designed template gives you peace of mind, knowing your application has the best possible chance of being seen by a decision-maker.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Finding the Right Resume Style for Your Industry and Career Level</h3>
            <p>
              We understand that a one-size-fits-all approach doesn’t work for resumes. Different industries and career levels require different presentation styles. That's why our collection is incredibly diverse. For those in creative fields like graphic design or marketing, we offer modern resume templates that incorporate creative layouts, color accents, and unique typography to showcase your design sensibility. These templates allow you to express your personality while maintaining a professional edge.
            </p>
            <p>
              For individuals in more traditional sectors such as finance, law, or academia, our classic and professional templates are the perfect choice. These designs prioritize clarity, readability, and a formal structure, conveying a sense of authority and reliability. They often feature serif fonts, clean lines, and a traditional chronological format. We also have specific templates tailored for students and recent graduates, which emphasize education, internships, and skills over extensive work experience. Entry-level resume templates provide a solid structure to highlight potential and enthusiasm, helping you land that critical first job. No matter your field or experience level, you'll find a design that helps you put your best foot forward.
            </p>
            
            <h3 className="text-2xl font-bold mt-8 mb-4">How to Customize Your Resume in Google Docs Effortlessly</h3>
            <p>
              The true advantage of our templates is how easy they are to use within Google Docs. You don't need any specialized software or design skills. Simply browse our library, choose the template that best suits your style, and click to make a copy. It will open directly in your Google Docs, ready for you to personalize. You have full control to edit every element. Replace the placeholder text with your own career story. Highlight your key achievements with compelling action verbs and quantifiable results.
            </p>
            <p>
              Customization goes beyond just the text. You can easily change the color scheme to match your personal brand or the company you're applying to. Adjust fonts, tweak spacing, and reorder sections to best highlight your strengths. The collaborative features of Google Docs are also a huge asset. You can share your draft with a mentor, professor, or friend for feedback, and they can leave comments directly on the document. This collaborative process helps you refine your resume until it's perfect. Once you're finished, you can download your resume as a PDF—the universally accepted format for job applications—ensuring it looks exactly as you designed it on any device.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-lg font-bold">How do I use your free resume templates?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    It's incredibly simple. Just browse the collection, click on the resume design you like, and when it opens in Google Docs, go to "File" > "Make a copy." This will save the template directly to your personal Google Drive, where you can begin editing it immediately.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-lg font-bold">Are your resume templates really free?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes, absolutely. All of the resume templates available on our site are completely free to use. Our goal is to provide accessible, high-quality tools to help everyone in their job search, without any hidden costs.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-lg font-bold">Are these templates ATS-friendly?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Many of our templates are specifically designed to be Applicant Tracking System (ATS) friendly. We use clean layouts, standard fonts, and clear hierarchies that parsing software can easily read. Look for templates described as "ATS-friendly" or "ATS-compatible" to maximize your chances of getting past the initial screening.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-lg font-bold">Can I customize the colors and fonts in the templates?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Of course. Full customization is one of the key benefits of using Google Docs. You can change the colors, fonts, spacing, and section order to perfectly match your personal style and the requirements of the job you're applying for.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-lg font-bold">What is the best format to save my resume in?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                     The industry standard format for submitting a resume is PDF. Once you have finished editing your template in Google Docs, you should always download it as a PDF ("File" > "Download" > "PDF Document"). This preserves your formatting perfectly and ensures that anyone can open and view your resume exactly as you intended, on any device.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
        </div>
      </section>
    </div>
  );
}
