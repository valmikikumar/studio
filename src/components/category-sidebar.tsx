
import type { Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NavigationMenuLink } from "./ui/navigation-menu";

interface CategorySidebarProps {
  categories: Category[];
  isSubcategory?: boolean;
}

const getCategoryUrl = (name: string) => {
    return `/templates/${name.toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[’']/g, '')}`;
}

function CategoryListItem({ category }: { category: Category }) {
  return (
    <li>
      <Link
        href={getCategoryUrl(category.name)}
        passHref
        legacyBehavior
      >
        <a className="flex justify-between items-center py-1 text-sm text-muted-foreground hover:text-primary group">
            <span className="group-hover:underline">{category.name}</span>
            <Badge variant="secondary" className="bg-gray-100 text-gray-600 group-hover:bg-primary group-hover:text-primary-foreground">
            {category.count}
            </Badge>
        </a>
      </Link>
    </li>
  );
}

export default function CategorySidebar({ categories, isSubcategory = false }: CategorySidebarProps) {
  const Wrapper = isSubcategory ? 'div' : Accordion;
  const wrapperProps = isSubcategory ? {} : { type: "multiple", defaultValue: categories.map(c => c.id), className: "w-full" };

  return (
    <div className={!isSubcategory ? 'sticky top-24' : ''}>
      {!isSubcategory && (
        <h3 className="text-sm font-semibold mb-2 text-muted-foreground">CATEGORIES</h3>
      )}
      <Wrapper {...wrapperProps}>
        {categories.map((category) => (
          <AccordionItem value={category.id} key={category.id}>
            <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                <div className="flex justify-between items-center w-full">
                    <Link href={getCategoryUrl(category.name)} passHref legacyBehavior>
                      <a className="hover:underline">
                        <span>{category.name}</span>
                      </a>
                    </Link>
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600 mr-2">
                        {category.count}
                    </Badge>
                </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pl-4 pt-2 border-l border-gray-200 ml-2">
                {category.children?.map((child) => (
                  <CategoryListItem key={child.id} category={child} />
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Wrapper>
    </div>
  );
}
