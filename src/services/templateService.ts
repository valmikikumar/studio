
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp } from 'firebase/firestore';
import type { Template } from '@/lib/types';

// A type for the new template data coming from the form, excluding server-generated fields
export type NewTemplateData = Omit<Template, 'id' | 'slug'>;

const generateSlug = (title: string, type: 'Docs' | 'Slides' | 'Sheets') => {
    const typeSlug = type.toLowerCase();
    return `${title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')}-free-google-${typeSlug}-template`;
}

// Function to add a new template to Firestore
export async function addTemplate(templateData: NewTemplateData): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'templates'), {
      ...templateData,
      slug: generateSlug(templateData.title, templateData.type),
      createdAt: serverTimestamp(), // Add a timestamp
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding document: ", error);
    throw new Error("Failed to add template to the database.");
  }
}

// Function to get all templates from Firestore
export async function getTemplates(): Promise<Template[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "templates"));
    const templates: Template[] = [];
    querySnapshot.forEach((doc) => {
      // Important: ensure the document data matches the Template type
      const data = doc.data();
      templates.push({
        id: doc.id,
        slug: data.slug || generateSlug(data.title, data.type),
        title: data.title,
        description: data.description,
        coverUrl: data.coverUrl,
        tags: data.tags || [],
        price: data.price || 0,
        category: data.category,
        type: data.type,
      });
    });
    return templates;
  } catch (error) {
    console.error("Error getting documents: ", error);
    throw new Error("Failed to fetch templates from the database.");
  }
}
