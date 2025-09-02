
import CategorySidebar from '@/components/category-sidebar';
import TemplateGrid from '@/components/template-grid';
import { categories, templates } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function CategoryPage() {
  const categoryName = 'Calendars';
  const category = categories.find(c => c.name.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    notFound();
  }

  const categoryTemplates = templates.filter(t => t.category.toLowerCase() === categoryName.toLowerCase());

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-2">Free Calendar Templates for Google Docs</h1>
        <p className="text-muted-foreground max-w-4xl mx-auto md:mx-0">
            Organize your life and stay ahead of your schedule with our versatile collection of calendar templates for Google Docs. From yearly overviews to detailed daily planners, our free, customizable, and printable templates are designed to help you manage your time effectively.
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
          <h2 className="text-3xl font-bold mb-4">Master Your Time with Our Calendar Templates</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              In our busy lives, effective time management is the key to productivity and peace of mind. A well-structured calendar is the most fundamental tool for achieving this, providing a clear visual overview of your commitments, deadlines, and goals. Whether you're a student juggling classes and assignments, a professional managing complex projects, or a parent organizing family activities, a reliable calendar is indispensable. However, finding the right format that fits your specific needs can be a challenge. That’s why we’ve developed a comprehensive suite of free calendar templates for Google Docs, designed to bring clarity, organization, and style to your planning.
            </p>
            <p>
              Our collection of calendar templates is designed to be as diverse as your scheduling needs. We offer a wide array of formats, including yearly, monthly, weekly, and daily calendars, each thoughtfully designed for maximum functionality and aesthetic appeal. By using our templates, you can skip the tedious process of creating a calendar from scratch and instead jump right into planning. These templates provide a robust framework that is fully editable, allowing you to tailor every detail to your personal or professional life. Start taking control of your schedule today with a tool that is both powerful and incredibly easy to use.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">The Indispensable Role of Calendars in Modern Life</h3>
            <p>
              A calendar does more than just track dates; it empowers you to be proactive rather than reactive. By laying out your schedule, you can anticipate upcoming events, allocate your time and resources efficiently, and prevent conflicts before they arise. It serves as a centralized hub for all your important information, from meeting appointments and project deadlines to birthdays and holidays. This visual roadmap helps you prioritize tasks, set realistic goals, and make steady progress toward them.
            </p>
            <p>
              Furthermore, using a calendar can significantly reduce stress and mental clutter. When your commitments are written down, you free up mental energy that would otherwise be spent trying to remember everything. This clarity allows for better focus and concentration on the task at hand. A shared calendar can also dramatically improve collaboration within teams and families, ensuring everyone is aligned and aware of collective responsibilities and events. It's a simple tool with a profound impact on personal and professional effectiveness.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">A Calendar for Every Planning Style</h3>
            <p>
              Our template library caters to every possible planning preference. For long-term strategic planning, our yearly calendar templates provide a high-level overview of the entire year on a single page, perfect for setting annual goals or tracking major milestones. Our monthly calendar templates are the most popular choice, offering a classic grid layout that is ideal for tracking appointments, deadlines, and recurring events. They provide enough detail for effective planning without feeling overwhelming.
            </p>
            <p>
             For those who require more detailed scheduling, our weekly calendar templates offer a breakdown of the week with space for daily to-do lists and notes. They are perfect for students planning their study schedule or professionals managing a busy work week. Finally, our daily planner templates provide an in-depth, hour-by-hour schedule to meticulously plan your day, ensuring that every moment is used effectively. Many of our designs also come in various visual styles, from clean and minimalist to colorful and decorative, so you can choose a calendar that motivates and inspires you.
            </p>
            
            <h3 className="text-2xl font-bold mt-8 mb-4">Effortless Customization in Google Docs</h3>
            <p>
              The flexibility of Google Docs is what makes our calendar templates so powerful. With just a few clicks, you can transform any template into your personalized planning tool. Adjust the color scheme to highlight different types of events, change fonts to match your personal style, or add your company logo for a professional touch. The intuitive table tools in Google Docs make it easy to modify the layout, merge cells for multi-day events, or add rows for extra notes.
            </p>
            <p>
              You can easily populate the calendar with your own events and deadlines. The collaborative features of Google Docs allow you to share your calendar with family, friends, or colleagues. They can view your schedule or, if you grant them permission, add events and make edits directly. This is perfect for coordinating team projects or family vacations. Once your calendar is set up, you can print it out for your desk or keep it as a live digital document that is accessible from any device.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-bold text-lg mb-2">How do I access these calendar templates?</h4>
                        <p className="text-muted-foreground">
                            Simply browse our collection, click the calendar template you like, and it will prompt you to make a copy in your Google Docs. The file will be saved directly to your Google Drive, ready for you to edit.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I use these templates for any year?</h4>
                        <p className="text-muted-foreground">
                            Yes. While some templates may be pre-filled for the current year, they are all fully editable. You can easily change the dates, days of the week, and year to adapt them for any time frame you need.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Are the calendars printer-friendly?</h4>
                        <p className="text-muted-foreground">
                            Absolutely. All our calendar templates are designed to be easily printable. They are formatted for standard paper sizes (like A4 or Letter) and you can print them directly from Google Docs via the "File" > "Print" menu.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-2">Can I share my calendar with others?</h4>
                        <p className="text-muted-foreground">
                            Yes, that's one of the best features of using Google Docs! You can use the "Share" button to send a link to your family, friends, or team members. You can give them view-only access or allow them to comment or edit the calendar collaboratively in real-time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
