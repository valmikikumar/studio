"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Search, Facebook, Twitter, Instagram } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden -ml-4">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0 pt-10">
             <Link href="/" className="mr-6 flex items-center space-x-2 mb-6 px-4">
                <span className="font-bold text-2xl">GDOC</span>
            </Link>
            <div className="px-4">
              <CategorySidebar categories={categories} />
            </div>
          </SheetContent>
        </Sheet>
      
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold text-2xl">
              GDOC
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/templates" className="hover:text-primary">Templates</Link>
            <Link href="/types" className="hover:text-primary">Types</Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search templates..."
                  className="w-full pl-9 md:w-64 lg:w-80 bg-gray-100 border-transparent focus:bg-white focus:border-input"
                />
              </div>
            </form>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-3 text-muted-foreground">
            <Link href="#" className="hover:text-primary"><Facebook size={20}/></Link>
            <Link href="#" className="hover:text-primary"><Twitter size={20}/></Link>
            <Link href="#" className="hover:text-primary"><Instagram size={20}/></Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
