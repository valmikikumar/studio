
import type { Template, Category } from './types';

// This file now primarily manages the category structure.
// Template data is now fetched from Firestore.

// The hardcoded templates have been removed.
export const templates: Template[] = [];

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

// Note: Counts will no longer be accurate from this static file.
// A dynamic approach would be needed to count templates from Firestore per category.
function setCategoryCounts(categories: Omit<Category, 'count'>[]): Category[] {
  return categories.map(category => {
    let count = 0;
    if (category.children) {
      const childrenWithCounts = setCategoryCounts(category.children);
      count = childrenWithCounts.reduce((acc, child) => acc + child.count, 0);
      return { ...category, count, children: childrenWithCounts };
    } else {
      count = 0; // Set to 0 as we are no longer using static counts
      return { ...category, count };
    }
  });
}

export const categories: Category[] = setCategoryCounts(rawCategories);
