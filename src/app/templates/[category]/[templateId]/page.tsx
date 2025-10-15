

import { templates as staticTemplates } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import TemplateCard from '@/components/template-card';
import { Calendar, FileText, Ruler, Laptop, Download, Share2, Pin } from 'lucide-react';
import type { Metadata } from 'next';
import { getTemplates } from '@/services/templateService';

export async function generateMetadata({ params }: { params: { templateId: string } }): Promise<Metadata> {
  const allTemplates = await getTemplates();
  const template = allTemplates.find(t => t.slug === params.templateId);

  if (!template) {
    return {
      title: 'Template Not Found',
      description: 'The template you are looking for does not exist.',
    };
  }

  const title = `${template.title} - Free Google ${template.type} Template`;
  const description = `Download our free, professional ${template.title} template for Google ${template.type}. Easy to edit and customize. ${template.description.substring(0, 120)}...`;
  const keywords = ['google doc template', `google doc ${template.category.toLowerCase()} template`, template.title, ...template.tags];

  return {
    title,
    description,
    keywords,
    openGraph: {
        title,
        description,
        images: [
            {
                url: template.coverUrl,
                width: 800,
                height: 600,
                alt: title,
            },
        ],
    },
  };
}


export default async function TemplatePage({ params }: { params: { category: string, templateId: string } }) {
  const allTemplates = await getTemplates();
  const template = allTemplates.find(t => t.slug === params.templateId);

  if (!template) {
    notFound();
  }

  const relatedTemplates = allTemplates
    .filter(t => t.category === template.category && t.id !== template.id)
    .slice(0, 6);
  
  const hint = template.tags.slice(0, 2).join(' ');
  const creationDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const categorySlug = template.category.toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[’']/g, '');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link>
        {' / '}
        <Link href={`/templates/${categorySlug}`} className="hover:text-primary">{template.category}</Link>
        {' / '}
        <span>{template.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="relative aspect-[3/4] w-full max-w-2xl mx-auto border rounded-lg shadow-lg overflow-hidden">
            <Image
              src={template.coverUrl}
              alt={`Preview of ${template.title}`}
              fill
              className="object-cover"
              data-ai-hint={hint}
            />
          </div>
        </div>
        
        <div className="md:col-span-1">
          <h1 className="text-3xl font-bold mb-1">{template.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">Free Google {template.type} Template</p>

          <div className="bg-gray-50 p-4 rounded-lg border">
            <h3 className="font-semibold text-lg mb-4">Item details</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>Created: {creationDate}</span>
              </li>
              <li className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-gray-500" />
                <span>File: Google {template.type}</span>
              </li>
              <li className="flex items-center gap-3">
                <Ruler className="w-4 h-4 text-gray-500" />
                <span>Dimensions: 8.3 x 11.7 in</span>
              </li>
               <li className="flex items-center gap-3">
                <Laptop className="w-4 h-4 text-gray-500" />
                <span>Compatible with: Google Docs, Microsoft Word, Mac Pages</span>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col gap-3 mt-6">
            <Button asChild size="lg" className="w-full">
              <Link href={`/download/${template.id}`}>
                <Download className="mr-2 h-5 w-5" />
                Use this template
              </Link>
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <Pin className="mr-2 h-4 w-4" />
                Pin it
              </Button>
               <Button variant="outline" className="w-full">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-4">Description</h2>
            <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                <p>{template.description}</p>
                <p>
                    With a clean yet stylish design, this simple resume can be used for any profession and at any stage of a career. Its clearly-marked text sections and clean layout make it easy for recruiters to scan and read, while its visual design will help you stand out. There is a wide range of projects, professional background, academic qualifications, and personal interests, varying from education and academies to hobbies. This will enable others to describe you as perfectly as possible. It will portray you as a person with one or particular position. It will portray you as a person with one or particular position.
                </p>
                <p>
                    You will be able to integrate this resume into your life. Take the first confident steps towards career achievements and it comes that will change your life. In addition, it can be easily changed and modified. After all, it is thanks to a convenient computer system - Google Docs that you can integrate all changes quickly and efficiently. Moreover, concentrate your confidence and professionalism with free-to-use templates at your fingertips.
                </p>
            </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold mb-4">Tags</h3>
        <div className="flex flex-wrap gap-2">
            {template.tags.map(tag => (
                <Badge key={tag} variant="outline" className="font-normal">{tag}</Badge>
            ))}
             <Badge variant="outline" className="font-normal">more</Badge>
        </div>
      </div>
      
      <div className="mt-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Relevant Items</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {relatedTemplates.map(relatedTemplate => (
            <TemplateCard key={relatedTemplate.id} template={relatedTemplate} />
          ))}
        </div>
      </div>
    </div>
  );
}
