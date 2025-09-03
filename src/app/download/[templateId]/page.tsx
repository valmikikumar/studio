
"use client";

import { getTemplates } from '@/services/templateService';
import { notFound, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import TemplateGrid from '@/components/template-grid';
import type { Template } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DownloadPage({ params }: { params: { templateId: string } }) {
  const [template, setTemplate] = useState<Template | null>(null);
  const [relatedTemplates, setRelatedTemplates] = useState<Template[]>([]);
  const [allTemplates, setAllTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchAllTemplates = async () => {
      try {
        const templates = await getTemplates();
        setAllTemplates(templates);
        const currentTemplate = templates.find(t => t.id === params.templateId);

        if (currentTemplate) {
          setTemplate(currentTemplate);
          const related = templates
            .filter(t => t.category === currentTemplate.category && t.id !== currentTemplate.id)
            .slice(0, 18);
          setRelatedTemplates(related);
        } else {
          notFound();
        }
      } catch (error) {
        console.error("Failed to fetch templates:", error);
        notFound();
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllTemplates();
  }, [params.templateId]);

  useEffect(() => {
    if (isLoading) return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setButtonsVisible(true);
      if (template?.gdocUrl) {
        window.location.href = template.gdocUrl;
      }
    }
  }, [countdown, isLoading, template]);

  if (isLoading) {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto text-center space-y-4">
                 <Skeleton className="h-10 w-3/4 mx-auto" />
                 <Skeleton className="h-20 w-full mx-auto" />
                 <Skeleton className="h-24 w-1/2 mx-auto" />
            </div>
        </div>
    )
  }
  
  if (!template) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-2">
            Thank you! Your link will be ready in <span className="text-primary">{countdown}</span> seconds
        </h1>
        <p className="text-muted-foreground mb-8">
            This website is all about creating fantastic design resources and sharing with you. So feel free to look around and you might find useful stuff for your projects. Our project creates free templates available for personal and commercial use. We do not require attribution in the final pro…
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-12">
            <div className="flex flex-col gap-3">
                {buttonsVisible ? (
                    <>
                        <Button asChild size="lg" className="w-full">
                            <Link href={template.gdocUrl} target="_blank">Start editing now in Google Docs</Link>
                        </Button>
                        {template.wordFileUrl && (
                             <Button asChild variant="outline" size="lg" className="w-full border-primary text-primary hover:bg-primary/10 hover:text-primary">
                                <Link href={template.wordFileUrl} target="_blank">Download version for Microsoft Office</Link>
                            </Button>
                        )}
                    </>
                ) : (
                    <div className="h-[92px] flex items-center justify-center bg-gray-100 rounded-md">
                        <p className="text-muted-foreground">Your download will appear here...</p>
                    </div>
                )}
            </div>
             <div className="text-center">
                {/* Removed rating section */}
            </div>
        </div>
      </div>
      
      <TemplateGrid templates={relatedTemplates} />
    </div>
  );
}
