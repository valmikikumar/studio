
"use client";

import * as React from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Search, Crown } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import GooDocsLogo from "./GooDocsLogo";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";
import { useRouter } from 'next/navigation';

function MegaMenu() {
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
                        <Link href={`/templates/${childCategory.name.toLowerCase().replace(/ /g, '-')}`} passHref legacyBehavior>
                          <NavigationMenuLink>
                              {childCategory.name}
                          </NavigationMenuLink>
                        </Link>
                      </h3>
                    <ul className="space-y-1">
                      {childCategory.children?.map((item) => (
                        <ListItem key={item.id} href={`/templates/${item.name.toLowerCase().replace(/ /g, '-')}`} title={item.name} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
         <NavigationMenuItem>
            <Link href="/templates/personal" passHref legacyBehavior>
              <NavigationMenuLink asChild>
                <a className={navigationMenuTriggerStyle()}>Personal</a>
              </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(({ className, title, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href || '#'}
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
ListItem.displayName = "ListItem"


export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="bg-blue-700 text-white">
        <div className="container mx-auto flex h-12 items-center justify-center px-4">
          <p className="text-sm font-medium text-center">
            Get unlimited access to 5000+ Templates for Google Docs, Slides and
            Sheets
          </p>
          <Button className="ml-4 bg-yellow-500 text-black hover:bg-yellow-600 rounded-lg text-sm font-bold">
            <Crown className="h-4 w-4 mr-2 fill-current" />
            Unlimited Access
          </Button>
        </div>
      </div>
      <div className="container px-4">
        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="flex h-16 items-center justify-between">
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-3">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0 pt-10">
                <SheetHeader>
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                </SheetHeader>
                <Link
                  href="/"
                  className="mr-6 flex items-center space-x-2 mb-6 px-4"
                >
                  <GooDocsLogo />
                </Link>
                <div className="px-4">
                  <CategorySidebar categories={categories} />
                </div>
              </SheetContent>
            </Sheet>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">Log in</Button>
              <Button size="sm">Sign up</Button>
            </div>
          </div>
          <div className="flex h-16 items-center border-t">
              <div className="mr-6">
                 <Link href="/" className="flex items-center space-x-2">
                    <GooDocsLogo />
                  </Link>
              </div>
              <div className="flex-1">
                <form onSubmit={handleSearchSubmit}>
                  <div className="relative">
                    <Input
                      type="search"
                      placeholder="Search thousands of templates ..."
                      className="w-full pl-4 pr-10 border-gray-300 focus:border-primary focus:ring-primary h-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  </div>
                </form>
              </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:flex h-20 items-center">
          <div className="mr-8 flex">
            <Link href="/" className="flex items-center space-x-2">
              <GooDocsLogo />
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-between">
            <MegaMenu />
            <div className="w-full max-w-sm">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <Input
                    type="search"
                    placeholder="Search thousands of templates ..."
                    className="w-full pl-4 pr-10 border-gray-300 focus:border-primary focus:ring-primary"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </form>
            </div>
          </div>

          <div className="flex flex-1 md:flex-none items-center justify-end space-x-2 ml-4">
            <Button variant="outline">Log in</Button>
            <Button>Sign up</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
