
"use client";

import { templates } from '@/lib/data';
import { notFound } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import TemplateGrid from '@/components/template-grid';

export default function DownloadPage({ params }: { params: { templateId: string } }) {
  const template = templates.find(t => t.id === params.templateId);
  const [countdown, setCountdown] = useState(5);
  const [buttonsVisible, setButtonsVisible] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setButtonsVisible(true);
    }
  }, [countdown]);
  
  if (!template) {
    notFound();
  }
  
  const relatedTemplates = templates
    .filter(t => t.category === template.category && t.id !== template.id)
    .slice(0, 18);

    const googleDocsLink = template.id === '67' 
    ? 'https://docs.google.com/document/d/16d2UvcMKx7_XnwQZ0BLTKGZsVtcyCADwp-2bnefuFPo/template/preview' 
    : '#';

    const officeLink = template.id === '67'
    ? '#' // Placeholder for MS Office link
    : '#';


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
                            <Link href={googleDocsLink}>Start editing now in Google Docs</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="w-full border-primary text-primary hover:bg-primary/10 hover:text-primary">
                            <Link href={officeLink}>Download version for Microsoft Office</Link>
                        </Button>
                    </>
                ) : (
                    <div className="h-[92px] flex items-center justify-center bg-gray-100 rounded-md">
                        <p className="text-muted-foreground">Your download will appear here...</p>
                    </div>
                )}
            </div>
             <div className="text-center">
                <p className="text-sm mb-2 text-muted-foreground">We value your opinion on our templates!</p>
                <div className="flex justify-center items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                    ))}
                </div>
                 <p className="text-sm mt-2 text-muted-foreground">Help us to be better... vote for us!</p>
            </div>
        </div>
      </div>
      
      <TemplateGrid templates={relatedTemplates} />
    </div>
  );
}

