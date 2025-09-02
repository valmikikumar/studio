"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Palette, Search } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Palette className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              TemplateFlow
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/templates">Templates</Link>
            <Link href="/tutorials">Tutorials</Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search templates..."
                  className="w-full pl-9 md:w-80"
                />
              </div>
            </form>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-2">
            <Button variant="ghost">Login</Button>
            <Button>Sign Up</Button>
          </nav>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
             <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                <Palette className="h-6 w-6 text-primary" />
                <span className="font-bold">TemplateFlow</span>
            </Link>
            <div className="flex flex-col space-y-4">
                <Link href="/templates" className="text-lg">Templates</Link>
                <Link href="/tutorials" className="text-lg">Tutorials</Link>
            </div>
            <div className="mt-8">
                <CategorySidebar categories={categories} />
            </div>
             <div className="absolute bottom-4 right-4 left-4 flex flex-col space-y-2">
                <Button variant="outline">Login</Button>
                <Button>Sign Up</Button>
            </div>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  );
}
