import type { Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface CategorySidebarProps {
  categories: Category[];
}

export default function CategorySidebar({ categories }: CategorySidebarProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Categories</CardTitle>
        </CardHeader>
        <CardContent>
            <nav>
                <ul className="space-y-2">
                {categories.map((category) => (
                    <li key={category.id}>
                    <Link
                        href={`/templates/${category.name.toLowerCase()}`}
                        className="flex justify-between items-center p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-accent-foreground"
                    >
                        <span>{category.name}</span>
                        <Badge variant="secondary">{category.count}</Badge>
                    </Link>
                    </li>
                ))}
                </ul>
            </nav>
        </CardContent>
    </Card>
  );
}
