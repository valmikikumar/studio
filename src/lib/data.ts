
import type { Template, Category } from './types';

const generateSlug = (title: string, type: 'Docs' | 'Slides' | 'Sheets') => {
    const typeSlug = type.toLowerCase();
    return `${title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')}-free-google-${typeSlug}-template`;
}

export const templates: Template[] = [
  { id: '1', slug: generateSlug('Recipe Page', 'Docs'), title: 'Recipe Page', description: 'A clean and modern resume template.', coverUrl: 'https://picsum.photos/300/400?random=1', tags: ['recipe', 'food', 'minimal'], price: 0, category: 'Recipes', type: 'Docs', },
  { id: '2', slug: generateSlug('ATS-Compatible Resume', 'Docs'), title: 'ATS-Compatible Resume', description: 'A professional pitch deck for startups.', coverUrl: 'https://picsum.photos/300/400?random=2', tags: ['resume', 'ats', 'business'], price: 15, category: 'Resumes', type: 'Docs', },
  { id: '3', slug: generateSlug('Weekly Meal Plan', 'Docs'), title: 'Weekly Meal Plan', description: 'Organize your week with this digital planner.', coverUrl: 'https://picsum.photos/300/400?random=3', tags: ['planner', 'meal', 'organization'], price: 5, category: 'Planners', type: 'Docs', },
  { id: '4', slug: generateSlug('Elementary School Newsletter', 'Docs'), title: 'Elementary School Newsletter', description: 'A stylish and professional invoice template.', coverUrl: 'https://picsum.photos/300/400?random=4', tags: ['newsletter', 'school', 'kids'], price: 0, category: 'Newsletters', type: 'Docs', },
  { id: '5', slug: generateSlug('Recipe Paper', 'Docs'), title: 'Recipe Paper', description: 'Engage your customers with this newsletter template.', coverUrl: 'https://picsum.photos/300/400?random=5', tags: ['recipe', 'paper', 'cooking'], price: 10, category: 'Recipes', type: 'Docs', },
  { id: '6', slug: generateSlug('Two Page Resume', 'Docs'), title: 'Two Page Resume', description: 'A professional brochure for corporate use.', coverUrl: 'https://picsum.photos/300/400?random=6', tags: ['resume', 'cv', 'professional'], price: 12, category: 'Resumes', type: 'Docs', },
  { id: '7', slug: generateSlug('Event Invitation', 'Docs'), title: 'Event Invitation', description: 'Showcase your work with this creative portfolio.', coverUrl: 'https://picsum.photos/300/400?random=7', tags: ['invitation', 'event', 'party'], price: 20, category: 'Invitations', type: 'Docs', },
  { id: '8', slug: generateSlug('Monthly Meal Plan', 'Sheets'), title: 'Monthly Meal Plan', description: 'Keep your projects on track.', coverUrl: 'https://picsum.photos/300/400?random=8', tags: ['planner', 'meal', 'monthly'], price: 0, category: 'Planners', type: 'Sheets', },
  { id: '9', slug: generateSlug('Printable Recipe', 'Docs'), title: 'Printable Recipe', description: 'A flyer template for real estate listings.', coverUrl: 'https://picsum.photos/300/400?random=9', tags: ['recipe', 'printable', 'food'], price: 8, category: 'Recipes', type: 'Docs', },
  { id: '10', slug: generateSlug('Printable Family Tree', 'Docs'), title: 'Printable Family Tree', description: 'A formal template for academic presentations.', coverUrl: 'https://picsum.photos/300/400?random=10', tags: ['family', 'tree', 'genealogy'], price: 0, category: 'Family Trees', type: 'Docs', },
  { id: '11', slug: generateSlug('Simple ATS-Friendly Resume', 'Docs'), title: 'Simple ATS-Friendly Resume', description: 'Simple invoice for freelance work.', coverUrl: 'https://picsum.photos/300/400?random=11', tags: ['resume', 'ats', 'simple'], price: 0, category: 'Resumes', type: 'Docs', },
  { id: '12', slug: generateSlug('Family Tree Siblings', 'Docs'), title: 'Family Tree Siblings', description: 'A visually appealing infographic resume.', coverUrl: 'https://picsum.photos/300/400?random=12', tags: ['family', 'tree', 'siblings'], price: 18, category: 'Family Trees', type: 'Docs', },
  { id: '13', slug: generateSlug('Minimalist Resume', 'Docs'), title: 'Minimalist Resume', description: 'A clean and modern resume template.', coverUrl: 'https://picsum.photos/300/400?random=13', tags: ['resume', 'cv', 'minimal'], price: 0, category: 'Resumes', type: 'Docs', },
  { id: '14', slug: generateSlug('Startup Pitch Deck', 'Slides'), title: 'Startup Pitch Deck', description: 'A professional pitch deck for startups.', coverUrl: 'https://picsum.photos/300/400?random=14', tags: ['pitch deck', 'startup', 'business'], price: 15, category: 'Slides', type: 'Slides', },
  { id: '15', slug: generateSlug('Weekly Digital Planner', 'Docs'), title: 'Weekly Digital Planner', description: 'Organize your week with this digital planner.', coverUrl: 'https://picsum.photos/300/400?random=15', tags: ['planner', 'digital', 'organization'], price: 5, category: 'Planners', type: 'Docs', },
  { id: '16', slug: generateSlug('Modern Business Invoice', 'Sheets'), title: 'Modern Business Invoice', description: 'A stylish and professional invoice template.', coverUrl: 'https://picsum.photos/300/400?random=16', tags: ['invoice', 'business', 'finance'], price: 0, category: 'Invoices', type: 'Sheets', },
  { id: '17', slug: generateSlug('Tri-Fold Brochure', 'Docs'), title: 'Tri-Fold Brochure', description: 'A tri-fold brochure for marketing.', coverUrl: 'https://picsum.photos/300/400?random=17', tags: ['brochure', 'marketing'], price: 0, category: 'Brochures', type: 'Docs' },
  { id: '18', slug: generateSlug('Corporate Brochure', 'Docs'), title: 'Corporate Brochure', description: 'A corporate brochure for business.', coverUrl: 'https://picsum.photos/300/400?random=18', tags: ['brochure', 'corporate'], price: 10, category: 'Brochures', type: 'Docs' },
  { id: '19', slug: generateSlug('Modern Business Card', 'Docs'), title: 'Modern Business Card', description: 'A modern business card design.', coverUrl: 'https://picsum.photos/300/400?random=19', tags: ['business card', 'modern'], price: 0, category: 'Business Cards', type: 'Docs' },
  { id: '20', slug: generateSlug('Minimalist Business Card', 'Docs'), title: 'Minimalist Business Card', description: 'A minimalist business card design.', coverUrl: 'https://picsum.photos/300/400?random=20', tags: ['business card', 'minimalist'], price: 5, category: 'Business Cards', type: 'Docs' },
  { id: '21', slug: generateSlug('2024 Yearly Calendar', 'Docs'), title: '2024 Yearly Calendar', description: 'A calendar for the year 2024.', coverUrl: 'https://picsum.photos/300/400?random=21', tags: ['calendar', '2024'], price: 0, category: 'Calendars', type: 'Docs' },
  { id: '22', slug: generateSlug('Monthly Calendar', 'Sheets'), title: 'Monthly Calendar', description: 'A printable monthly calendar.', coverUrl: 'https://picsum.photos/300/400?random=22', tags: ['calendar', 'monthly'], price: 0, category: 'Calendars', type: 'Sheets' },
  { id: '23', slug: generateSlug('Weekly Class Schedule', 'Docs'), title: 'Weekly Class Schedule', description: 'A weekly class schedule.', coverUrl: 'https://picsum.photos/300/400?random=23', tags: ['schedule', 'class', 'weekly'], price: 0, category: 'Class Schedules', type: 'Docs' },
  { id: '24', slug: generateSlug('Blank Lesson Plan', 'Docs'), title: 'Blank Lesson Plan', description: 'A blank lesson plan.', coverUrl: 'https://picsum.photos/300/400?random=24', tags: ['lesson', 'plan', 'education'], price: 0, category: 'Lesson Plans', type: 'Docs' },
  { id: '25', slug: generateSlug('Certificate of Achievement', 'Docs'), title: 'Certificate of Achievement', description: 'A certificate for achievements.', coverUrl: 'https://picsum.photos/300/400?random=25', tags: ['certificate', 'achievement'], price: 5, category: 'Certificates', type: 'Docs' },
  { id: '26', slug: generateSlug('Wedding Menu Floral', 'Docs'), title: 'Wedding Menu Floral', description: 'A floral wedding menu.', coverUrl: 'https://picsum.photos/300/400?random=26', tags: ['wedding', 'menu', 'floral'], price: 7, category: 'Wedding Menus', type: 'Docs' },
  { id: '27', slug: generateSlug('Modern Wedding Menu', 'Docs'), title: 'Modern Wedding Menu', description: 'A modern wedding menu.', coverUrl: 'https://picsum.photos/300/400?random=27', tags: ['wedding', 'menu', 'modern'], price: 7, category: 'Wedding Menus', type: 'Docs' },
  { id: '28', slug: generateSlug('Team Meeting Agenda', 'Docs'), title: 'Team Meeting Agenda', description: 'An agenda for team meetings.', coverUrl: 'https://picsum.photos/300/400?random=28', tags: ['agenda', 'meeting', 'team'], price: 0, category: 'Meeting Agendas', type: 'Docs' },
  { id: '29', slug: generateSlug('Board Meeting Agenda', 'Docs'), title: 'Board Meeting Agenda', description: 'An agenda for board meetings.', coverUrl: 'https://picsum.photos/300/400?random=29', tags: ['agenda', 'meeting', 'board'], price: 5, category: 'Meeting Agendas', type: 'Docs' },
  { id: '30', slug: generateSlug('Project Proposal', 'Docs'), title: 'Project Proposal', description: 'A proposal for a new project.', coverUrl: 'https://picsum.photos/300/400?random=30', tags: ['proposal', 'project', 'business'], price: 10, category: 'Proposals', type: 'Docs' },
  { id: '31', slug: generateSlug('Bridal Shower Invitation', 'Docs'), title: 'Bridal Shower Invitation', description: 'An invitation for a bridal shower.', coverUrl: 'https://picsum.photos/300/400?random=31', tags: ['invitation', 'bridal', 'shower'], price: 7, category: 'Bridal Shower Invitations', type: 'Docs' },
  { id: '32', slug: generateSlug('Wedding Ceremony Script', 'Docs'), title: 'Wedding Ceremony Script', description: 'A script for a wedding ceremony.', coverUrl: 'https://picsum.photos/300/400?random=32', tags: ['wedding', 'ceremony', 'script'], price: 7, category: 'Ceremony Scripts', type: 'Docs' },
  { id: '33', slug: generateSlug('Wedding Checklist', 'Sheets'), title: 'Wedding Checklist', description: 'A checklist for wedding planning.', coverUrl: 'https://picsum.photos/300/400?random=33', tags: ['wedding', 'checklist', 'planning'], price: 7, category: 'Wedding Checklists', type: 'Sheets' },
  { id: '34', slug: generateSlug('Wedding Guest List', 'Sheets'), title: 'Wedding Guest List', description: 'A guest list for a wedding.', coverUrl: 'https://picsum.photos/300/400?random=34', tags: ['wedding', 'guest', 'list'], price: 7, category: 'Wedding Guest Lists', type: 'Sheets' },
  { id: '35', slug: generateSlug('Elegant Wedding Invitation', 'Docs'), title: 'Elegant Wedding Invitation', description: 'An elegant wedding invitation.', coverUrl: 'https://picsum.photos/300/400?random=35', tags: ['wedding', 'invitation', 'elegant'], price: 7, category: 'Wedding Invitations', type: 'Docs' },
  { id: '36', slug: generateSlug('Wedding RSVP Card', 'Docs'), title: 'Wedding RSVP Card', description: 'An RSVP card for a wedding.', coverUrl: 'https://picsum.photos/300/400?random=36', tags: ['wedding', 'rsvp', 'card'], price: 7, category: 'Wedding RSVP’s', type: 'Docs' },
  { id: '37', slug: generateSlug('Save the Date Card', 'Docs'), title: 'Save the Date Card', description: 'A save the date card for a wedding.', coverUrl: 'https://picsum.photos/300/400?random=37', tags: ['wedding', 'save the date', 'card'], price: 7, category: 'Save the Dates', type: 'Docs' },
  { id: '38', slug: generateSlug('Wedding Seating Chart', 'Docs'), title: 'Wedding Seating Chart', description: 'A seating chart for a wedding reception.', coverUrl: 'https://picsum.photos/300/400?random=38', tags: ['wedding', 'seating', 'chart'], price: 7, category: 'Wedding Seating Charts', type: 'Docs' },
  { id: '39', slug: generateSlug('Wedding Day Timeline', 'Docs'), title: 'Wedding Day Timeline', description: 'A timeline for the wedding day.', coverUrl: 'https://picsum.photos/300/400?random=39', tags: ['wedding', 'timeline', 'schedule'], price: 7, category: 'Wedding Timelines', type: 'Docs' },
  { id: '40', slug: generateSlug('College Ruled Lined Paper', 'Docs'), title: 'College Ruled Lined Paper', description: 'A standard lined paper template.', coverUrl: 'https://picsum.photos/300/400?random=40', tags: ['lined', 'paper', 'notes'], price: 0, category: 'Lined Papers', type: 'Docs' },
  { id: '41', slug: generateSlug('School Newspaper', 'Docs'), title: 'School Newspaper', description: 'A template for a school newspaper.', coverUrl: 'https://picsum.photos/300/400?random=41', tags: ['newspaper', 'school', 'publication'], price: 0, category: 'Newspapers', type: 'Docs' },
  { id: '42', slug: generateSlug('Math Quiz', 'Docs'), title: 'Math Quiz', description: 'A template for a math quiz.', coverUrl: 'https://picsum.photos/300/400?random=42', tags: ['quiz', 'math', 'test'], price: 0, category: 'Quizzes', type: 'Docs' },
  { id: '43', slug: generateSlug('Book Report', 'Docs'), title: 'Book Report', description: 'A template for a book report.', coverUrl: 'https://picsum.photos/300/400?random=43', tags: ['report', 'book', 'school'], price: 0, category: 'Reports', type: 'Docs' },
  { id: '44', slug: generateSlug('School Announcement Flyer', 'Docs'), title: 'School Announcement Flyer', description: 'A flyer for school announcements.', coverUrl: 'https://picsum.photos/300/400?random=44', tags: ['flyer', 'school', 'announcement'], price: 0, category: 'School Announcements', type: 'Docs' },
  { id: '45', slug: generateSlug('Business Plan', 'Docs'), title: 'Business Plan', description: 'A comprehensive business plan template.', coverUrl: 'https://picsum.photos/300/400?random=45', tags: ['business', 'plan', 'startup'], price: 25, category: 'Business Plans', type: 'Docs' },
  { id: '46', slug: generateSlug('Company Letterhead', 'Docs'), title: 'Company Letterhead', description: 'Official company letterhead.', coverUrl: 'https://picsum.photos/300/400?random=46', tags: ['letterhead', 'business', 'corporate'], price: 5, category: 'Letterheads', type: 'Docs' },
  { id: '47', slug: generateSlug('Formal Business Letter', 'Docs'), title: 'Formal Business Letter', description: 'A template for formal business letters.', coverUrl: 'https://picsum.photos/300/400?random=47', tags: ['letter', 'business', 'formal'], price: 0, category: 'Letters', type: 'Docs'},
  { id: '48', slug: generateSlug('Mind Map Brainstorm', 'Docs'), title: 'Mind Map Brainstorm', description: 'A mind map for brainstorming sessions.', coverUrl: 'https://picsum.photos/300/400?random=48', tags: ['mindmap', 'brainstorm', 'ideas'], price: 0, category: 'Mind Maps', type: 'Docs'},
  { id: '49', slug: generateSlug('Simple Notes Page', 'Docs'), title: 'Simple Notes Page', description: 'A simple page for taking notes.', coverUrl: 'https://picsum.photos/300/400?random=49', tags: ['notes', 'writing', 'simple'], price: 0, category: 'Notes', type: 'Docs'},
  { id: '50', slug: generateSlug('Shipping Packing Slip', 'Sheets'), title: 'Shipping Packing Slip', description: 'A packing slip for shipping orders.', coverUrl: 'https://picsum.photos/300/400?random=50', tags: ['packing', 'slip', 'shipping'], price: 0, category: 'Packing Slips', type: 'Sheets'},
  { id: '51', slug: generateSlug('Product Price List', 'Sheets'), title: 'Product Price List', description: 'A template for a product price list.', coverUrl: 'https://picsum.photos/300/400?random=51', tags: ['price', 'list', 'product'], price: 3, category: 'Price Lists', type: 'Sheets'},
  { id: '52', slug: generateSlug('Customer Feedback Survey', 'Docs'), title: 'Customer Feedback Survey', description: 'A survey to gather customer feedback.', coverUrl: 'https://picsum.photos/300/400?random=52', tags: ['survey', 'feedback', 'customer'], price: 0, category: 'Surveys', type: 'Docs'},
  { id: '53', slug: generateSlug('Monthly Budget', 'Sheets'), title: 'Monthly Budget', description: 'A monthly budget planner.', coverUrl: 'https://picsum.photos/300/400?random=53', tags: ['budget', 'finance', 'monthly'], price: 0, category: 'Budgets', type: 'Sheets'},
  { id: '54', slug: generateSlug('Event Flyer', 'Docs'), title: 'Event Flyer', description: 'A flyer for promoting events.', coverUrl: 'https://picsum.photos/300/400?random=54', tags: ['flyer', 'event', 'promo'], price: 0, category: 'Flyers', type: 'Docs'},
  { id: '55', slug: generateSlug('Summer Bucket List', 'Docs'), title: 'Summer Bucket List', description: 'A bucket list for summer activities.', coverUrl: 'https://picsum.photos/300/400?random=55', tags: ['bucket list', 'summer', 'personal'], price: 0, category: 'Bucket Lists', type: 'Docs'},
  { id: '56', slug: generateSlug('Weekly Checklist', 'Sheets'), title: 'Weekly Checklist', description: 'A weekly checklist for tasks.', coverUrl: 'https://picsum.photos/300/400?random=56', tags: ['checklist', 'weekly', 'tasks'], price: 0, category: 'Checklists', type: 'Sheets'},
  { id: '57', slug: generateSlug('Modern Cover Letter', 'Docs'), title: 'Modern Cover Letter', description: 'A modern cover letter template.', coverUrl: 'https://picsum.photos/300/400?random=57', tags: ['cover letter', 'job', 'application'], price: 5, category: 'Cover Letters', type: 'Docs'},
  { id: '58', slug: generateSlug('Professional CV', 'Docs'), title: 'Professional CV', description: 'A professional CV template.', coverUrl: 'https://picsum.photos/300/400?random=58', tags: ['cv', 'curriculum vitae', 'professional'], price: 5, category: 'CVs', type: 'Docs'},
  { id: '59', slug: generateSlug('Doctor Appointment Excuse Letter', 'Docs'), title: 'Doctor Appointment Excuse Letter', description: 'An excuse letter for a doctor appointment.', coverUrl: 'https://picsum.photos/300/400?random=59', tags: ['excuse', 'letter', 'doctor'], price: 0, category: 'Excuse Letters', type: 'Docs'},
  { id: '60', slug: generateSlug('Elegant Funeral Program', 'Docs'), title: 'Elegant Funeral Program', description: 'An elegant funeral program.', coverUrl: 'https://picsum.photos/300/400?random=60', tags: ['funeral', 'program', 'memorial'], price: 8, category: 'Funeral Programs', type: 'Docs'},
  { id: '61', slug: generateSlug('Printable Grocery List', 'Sheets'), title: 'Printable Grocery List', description: 'A printable grocery list.', coverUrl: 'https://picsum.photos/300/400?random=61', tags: ['grocery', 'list', 'shopping'], price: 0, category: 'Grocery Lists', type: 'Sheets'},
  { id: '62', slug: generateSlug('Travel Itinerary', 'Docs'), title: 'Travel Itinerary', description: 'A travel itinerary planner.', coverUrl: 'https://picsum.photos/300/400?random=62', tags: ['itinerary', 'travel', 'vacation'], price: 3, category: 'Itineraries', type: 'Docs'},
  { id: '63', slug: generateSlug('Vacation Packing List', 'Sheets'), title: 'Vacation Packing List', description: 'A packing list for vacation.', coverUrl: 'https://picsum.photos/300/400?random=63', tags: ['packing', 'list', 'travel'], price: 0, category: 'Packing Lists', type: 'Sheets'},
  { id: '64', slug: generateSlug('Travel Postcard', 'Docs'), title: 'Travel Postcard', description: 'A postcard from a travel destination.', coverUrl: 'https://picsum.photos/300/400?random=64', tags: ['postcard', 'travel', 'souvenir'], price: 2, category: 'Postcards', type: 'Docs'},
  { id: '65', slug: generateSlug('Formal Resignation Letter', 'Docs'), title: 'Formal Resignation Letter', description: 'A formal resignation letter.', coverUrl: 'https://picsum.photos/300/400?random=65', tags: ['resignation', 'letter', 'job'], price: 0, category: 'Resignation Letters', type: 'Docs'},
  { id: '66', slug: generateSlug('Super Bowl Squares Printable', 'Docs'), title: 'Super Bowl Squares Printable', description: 'A printable for Super Bowl squares.', coverUrl: 'https://picsum.photos/300/400?random=66', tags: ['super bowl', 'squares', 'game'], price: 0, category: 'Super Bowl Squares', type: 'Docs'},
  { id: '67', slug: generateSlug('Classic Resume', 'Docs'), title: 'Classic Resume', description: 'The Classic Resume Free Google Docs Template allows you to easily create a professional impression of yourself. Even without having personal meetings, this template is designed specifically for this purpose. The entire modern world consists of constant tests that each of us goes through. One of these, and oddly enough one of the most difficult, is the job search. Securing a vacant position requires considerable effort. So to facilitate your journey, we’ve created this Classic Resume Free Google Docs Template for your successful job application. The designer crafted this template with a taste for simplicity and elegance. It offers a clean and organized look that will impress employers and recruiters. Its snow-white shades and grotesque fonts allow you to create additional notes of aesthetics. Reasonable placement of text blocks will allow you to easily indicate your education, experience, participation in projects and your other merits. Whether you’re a recent graduate, an experienced professional, or a career changer, this template provides a universal format suitable for any job application. Moreover, use the convenient Google Docs editor to personalize the template to suit your preferences. Customize fonts, colors, and formatting to create a personalized resume that reflects your unique style and strengths. This template boasts a timeless design and professional layout, ensuring you stand out from your competitors and make a lasting impression on employers. In addition, you have the option to get and use it for free at', coverUrl: 'https://gdoc.io/uploads/classic-resume-free-google-docs-template-t-712x984.webp', tags: ['classic', 'resume', 'professional'], price: 0, category: 'Resumes', type: 'Docs'},
];

const templateCounts = templates.reduce((acc, template) => {
  acc[template.category] = (acc[template.category] || 0) + 1;
  return acc;
}, {} as Record<string, number>);

const rawCategories: Omit<Category, 'count'>[] = [
    {
        id: 'business',
        name: 'Business',
        children: [
            { id: 'brochures', name: 'Brochures' },
            { id: 'budgets', name: 'Budgets' },
            { id: 'business-cards', name: 'Business Cards' },
            { id: 'business-plans', name: 'Business Plans' },
            { id: 'certificates', name: 'Certificates' },
            { id: 'flyers', name: 'Flyers' },
            { id: 'invoices', name: 'Invoices' },
            { id: 'letterheads', name: 'Letterheads' },
            { id: 'letters', name: 'Letters' },
            { id: 'meeting-agendas', name: 'Meeting Agendas' },
            { id: 'menus', name: 'Menus' },
            { id: 'mind-maps', name: 'Mind Maps' },
            { id: 'newsletters', name: 'Newsletters' },
            { id: 'notes', name: 'Notes' },
            { id: 'packing-slips', name: 'Packing Slips' },
            { id: 'price-lists', name: 'Price Lists' },
            { id: 'proposals', name: 'Proposals' },
            { id: 'slides', name: 'Slides' },
            { id: 'surveys', name: 'Surveys' },
        ]
    },
    {
        id: 'education',
        name: 'Education',
        children: [
            { id: 'class-schedules', name: 'Class Schedules' },
            { id: 'family-trees', name: 'Family Trees' },
            { id: 'lesson-plans', name: 'Lesson Plans' },
            { id: 'lined-papers', name: 'Lined Papers' },
            { id: 'newspapers', name: 'Newspapers' },
            { id: 'quizzes', name: 'Quizzes' },
            { id: 'reports', name: 'Reports' },
            { id: 'school-announcements', name: 'School Announcements' },
        ]
    },
    {
        id: 'personal',
        name: 'Personal',
        children: [
            { id: 'bucket-lists', name: 'Bucket Lists' },
            { id: 'calendars', name: 'Calendars' },
            { id: 'checklists', name: 'Checklists' },
            { id: 'cover-letters', name: 'Cover Letters' },
            { id: 'cvs', name: 'CVs' },
            { id: 'excuse-letters', name: 'Excuse Letters' },
            { id: 'funeral-programs', name: 'Funeral Programs' },
            { id: 'grocery-lists', name: 'Grocery Lists' },
            { id: 'invitations', name: 'Invitations' },
            { id: 'itineraries', name: 'Itineraries' },
            { id: 'packing-lists', name: 'Packing Lists' },
            { id: 'planners', name: 'Planners' },
            { id: 'postcards', name: 'Postcards' },
            { id: 'recipes', name: 'Recipes' },
            { id: 'resignation-letters', name: 'Resignation Letters' },
            { id: 'resumes', name: 'Resumes' },
            { id: 'super-bowl-squares', name: 'Super Bowl Squares' },
        ]
    },
    {
        id: 'wedding',
        name: 'Wedding',
        children: [
            { id: 'bridal-shower-invitations', name: 'Bridal Shower Invitations' },
            { id: 'ceremony-scripts', name: 'Ceremony Scripts' },
            { id: 'wedding-checklists', name: 'Wedding Checklists' },
            { id: 'wedding-guest-lists', name: 'Wedding Guest Lists' },
            { id: 'wedding-invitations', name: 'Wedding Invitations' },
            { id: 'wedding-menus', name: 'Wedding Menus' },
            { id: 'wedding-rsvps', name: 'Wedding RSVP’s' },
            { id: 'save-the-dates', name: 'Save the Dates' },
            { id: 'wedding-seating-charts', name: 'Wedding Seating Charts' },
            { id: 'wedding-timelines', name: 'Wedding Timelines' },
        ]
    }
];

function setCategoryCounts(categories: Omit<Category, 'count'>[]): Category[] {
  return categories.map(category => {
    let count = 0;
    if (category.children) {
      const childrenWithCounts = setCategoryCounts(category.children);
      count = childrenWithCounts.reduce((acc, child) => acc + child.count, 0);
      return { ...category, count, children: childrenWithCounts };
    } else {
      count = templateCounts[category.name] || 0;
      return { ...category, count };
    }
  }).filter(category => category.count > 0 || (category.children && category.children.length > 0));
}

export const categories: Category[] = setCategoryCounts(rawCategories);

    
