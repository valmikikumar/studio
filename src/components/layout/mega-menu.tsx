
"use client";

import * as React from 'react';
import Link from 'next/link';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { categories } from "@/lib/data";
import type { Category } from "@/lib/types";
import { cn } from '@/lib/utils';

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(({ className, title, href, ...props }, ref) => {
  const categorySlug = (title || '').toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[’']/g, '');
  const finalHref = href || `/templates/${categorySlug}`;
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={finalHref}
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-sm text-muted-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-normal leading-none">{title}</div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default function MegaMenu() {
  const templateCategory: Category = {
    id: "templates",
    name: "Templates",
    children: categories,
    count: categories.reduce((acc, c) => acc + c.count, 0)
  };

  const navCategories: Category[] = [
    templateCategory,
    ...categories.filter(c => !['personal', 'wedding'].includes(c.id)),
  ];

  const getCategoryUrl = (name: string) => {
    return `/templates/${name.toLowerCase().replace(/ & /g, ' and ').replace(/ /g, '-').replace(/[’']/g, '')}`;
  }

  return (
    <NavigationMenu>
      <NavigationMenuList>
        {navCategories.map((category) => (
          <NavigationMenuItem key={category.id}>
            <NavigationMenuTrigger>{category.name}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-[600px] grid-cols-3 gap-x-4 gap-y-2 p-4 md:w-[700px] lg:w-[800px]">
                {category.children?.map((childCategory) => (
                  <div key={childCategory.id} className="flex flex-col">
                     <h3 className="mb-2 font-semibold text-foreground">
                        <Link href={getCategoryUrl(childCategory.name)} passHref legacyBehavior>
                          <NavigationMenuLink>
                              {childCategory.name}
                          </NavigationMenuLink>
                        </Link>
                      </h3>
                    <ul className="space-y-1">
                      {childCategory.children?.map((item) => (
                        <ListItem key={item.id} href={getCategoryUrl(item.name)} title={item.name} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
         <NavigationMenuItem>
            <Link href="/templates/personal" legacyBehavior passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Personal
              </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
