
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp, query, where } from 'firebase/firestore';
import type { Template } from '@/lib/types';

// A type for the new template data coming from the form, excluding server-generated fields
export type NewTemplateData = Omit<Template, 'id' | 'slug'>;

const generateSlug = (title: string, type: 'Docs' | 'Slides' | 'Sheets') => {
    const typeSlug = type.toLowerCase();
    const slug = title.toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[^\w-]+/g, '');
    return `${slug}-free-google-${typeSlug}-template`;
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
export async function getTemplates(category?: string): Promise<Template[]> {
  try {
    let q;
    if (category) {
        const categoryName = category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        q = query(collection(db, "templates"), where("category", "==", categoryName));
    } else {
        q = collection(db, "templates");
    }
    const querySnapshot = await getDocs(q);
    const templates: Template[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      templates.push({
        id: doc.id,
        slug: data.slug || generateSlug(data.title, data.type),
        title: data.title,
        description: data.description,
        coverUrl: data.coverUrl,
        gdocUrl: data.gdocUrl,
        wordFileUrl: data.wordFileUrl,
        tags: data.tags || [],
        price: data.price || 0,
        category: data.category,
        type: data.type,
        // Even if not used, acknowledging all fields from the DB is safer
        // createdAt: data.createdAt, 
      });
    });
    return templates;
  } catch (error) {
    console.error("Error getting documents: ", error);
    throw new Error("Failed to fetch templates from the database.");
  }
}
