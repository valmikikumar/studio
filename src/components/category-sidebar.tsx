import type { Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface CategorySidebarProps {
  categories: Category[];
}

export default function CategorySidebar({ categories }: CategorySidebarProps) {
  return (
    <div className="sticky top-24">
        <h3 className="text-sm font-semibold mb-4 text-muted-foreground">ALL</h3>
        <nav>
            <ul className="space-y-2">
            {categories.map((category) => (
                <li key={category.id}>
                <Link
                    href={`/templates/${category.name.toLowerCase()}`}
                    className="flex justify-between items-center py-1 text-sm text-muted-foreground hover:text-primary group"
                >
                    <span className="group-hover:underline">{category.name}</span>
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600 group-hover:bg-primary group-hover:text-primary-foreground">
                        {category.count}
                    </Badge>
                </Link>
                </li>
            ))}
            </ul>
        </nav>
    </div>
  );
}
