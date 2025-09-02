"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Search, Bell, HelpCircle } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      
        <div className="mr-4 hidden md:flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold text-2xl">
              GDOC
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="#" className="hover:text-primary">Docs</Link>
            <Link href="#" className="hover:text-primary">Slides</Link>
            <Link href="#" className="hover:text-primary">Sheets</Link>
            <Link href="#" className="hover:text-primary">More</Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-full pl-9 md:w-48 lg:w-64"
                />
              </div>
            </form>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-3 text-muted-foreground">
             <Button variant="ghost" size="icon">
                <HelpCircle size={20}/>
             </Button>
             <Button variant="ghost" size="icon">
                <Bell size={20}/>
             </Button>
             <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/100" alt="User" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </nav>
          <Button>Create</Button>
        </div>
      </div>
    </header>
  );
}
