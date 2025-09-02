import type { Template } from "@/lib/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "./ui/button";
import Link from "next/link";
import { Eye } from "lucide-react";

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const hint = template.tags.slice(0, 2).join(' ');

  return (
    <Card className="flex flex-col overflow-hidden group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={template.coverUrl}
          alt={template.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={hint}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button asChild variant="secondary">
                <Link href={`/t/${template.id}`}>
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                </Link>
            </Button>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-lg truncate">{template.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {template.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Badge variant={template.price > 0 ? "default" : "secondary"}>
          {template.price > 0 ? `$${template.price}` : "Free"}
        </Badge>
      </CardFooter>
    </Card>
  );
}
