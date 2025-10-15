
"use client";

import * as React from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MoreVertical, Search } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";
import GooDocsLogo from "./GooDocsLogo";
import { useRouter } from 'next/navigation';
import TopBar from './top-bar';
import MegaMenu from './mega-menu';
import { Separator } from '../ui/separator';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";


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
      <TopBar />
      <div className="container px-4">
        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="flex h-16 items-center justify-between">
            <div className="w-8"></div>
            <div className="flex flex-1 items-center justify-center">
                 <Link href="/" className="flex items-center space-x-2">
                    <GooDocsLogo />
                  </Link>
            </div>
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-mr-2">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="pr-0 pt-10">
                 <SheetHeader className="px-4">
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                </SheetHeader>
                <Link
                  href="/"
                  className="mr-6 flex items-center space-x-2 mb-6 px-4"
                >
                  <GooDocsLogo />
                </Link>
                <div className="px-4 mb-4">
                    <div className="flex flex-col space-y-2">
                        <Button variant="outline">Log in</Button>
                        <Button>Sign up</Button>
                    </div>
                </div>
                <Separator className='my-4' />
                <div className="px-4">
                  <CategorySidebar categories={categories} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex h-16 items-center border-t">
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
