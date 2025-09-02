import type { Template } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const hint = template.tags.slice(0, 2).join(' ');

  return (
    <Link href={`/t/${template.id}`} className="group block">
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
