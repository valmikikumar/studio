"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Search, ChevronDown, Crown } from "lucide-react";
import CategorySidebar from "../category-sidebar";
import { categories } from "@/lib/data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import GooDocsLogo from "./GooDocsLogo";

function NavMenu() {
  const menuItems = ["Templates", "Business", "Education", "Personal"];

  return (
    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
      {menuItems.map((item) => (
        <DropdownMenu key={item}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-1 hover:text-primary"
            >
              {item} <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Item 1</DropdownMenuItem>
            <DropdownMenuItem>Item 2</DropdownMenuItem>
            <DropdownMenuItem>Item 3</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </nav>
  );
}

export default function Header() {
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
      <div className="container flex h-20 items-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden -ml-4">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0 pt-10">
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

        <div className="mr-8 hidden md:flex">
          <Link href="/" className="flex items-center space-x-2">
            <GooDocsLogo />
          </Link>
        </div>

        <div className="hidden md:flex flex-1 items-center justify-between">
          <NavMenu />

          <div className="w-full max-w-sm">
            <form>
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search thousands of templates ..."
                  className="w-full pl-4 pr-10 border-gray-300 focus:border-primary focus:ring-primary"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-1 md:flex-none items-center justify-end space-x-2 ml-4">
          <Button variant="outline" className="hidden md:inline-flex">
            Log in
          </Button>
          <Button className="hidden md:inline-flex">Sign up</Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
