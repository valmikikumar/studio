
"use client";

import { useAuth } from "./auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/lib/data";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Upload New Template</CardTitle>
                <CardDescription>Fill out the form below to add a new template to the collection.</CardDescription>
            </div>
            <Button onClick={handleLogout} variant="outline">Logout</Button>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Template Title</Label>
              <Input id="title" placeholder="e.g., Modern Resume" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="A short description of the template..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                        {categories.map(cat => (
                            cat.children ? cat.children.map(child => (
                                <SelectItem key={child.id} value={child.name}>{child.name}</SelectItem>
                            )) : <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="type">Template Type</Label>
                    <Select>
                        <SelectTrigger id="type">
                            <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Docs">Docs</SelectItem>
                            <SelectItem value="Sheets">Sheets</SelectItem>
                            <SelectItem value="Slides">Slides</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input id="tags" placeholder="e.g., resume, modern, professional (comma-separated)" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="imageUrl">Cover Image URL</Label>
                    <Input id="imageUrl" placeholder="https://picsum.photos/300/400" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gdocUrl">Google Doc Link</Label>
                    <Input id="gdocUrl" placeholder="https://docs.google.com/..." />
                </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wordFile">Microsoft Word File</Label>
              <Input id="wordFile" type="file" />
               <p className="text-sm text-muted-foreground pt-1">Upload the .docx file for users to download.</p>
            </div>

            <Button type="submit">Upload Template</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
