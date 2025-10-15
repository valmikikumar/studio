
import type { Template } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const hint = template.tags.slice(0, 2).join(' ');
  const categorySlug = template.category.toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[’']/g, '');

  return (
    <Link href={`/templates/${categorySlug}/${template.slug}`} className="group block">
      <div className="overflow-hidden rounded-md border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={template.coverUrl}
            alt={template.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={hint}
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-sm text-center truncate">{template.title}</h3>
        </div>
      </div>
    </Link>
  );
}
