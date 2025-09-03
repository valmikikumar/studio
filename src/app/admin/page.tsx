
"use client";

import { useAuth } from "./auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/lib/data";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addTemplate } from "@/services/templateService";
import type { NewTemplateData } from "@/lib/types";
import { useState } from "react";
import { Loader2 } from "lucide-react";


const formSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Category is required"),
    type: z.enum(['Docs', 'Sheets', 'Slides']),
    tags: z.string().optional(),
    coverUrl: z.string().url("Please enter a valid URL"),
    gdocUrl: z.string().url("Please enter a valid Google Doc URL"),
    wordFileUrl: z.string().url("Please enter a valid URL for the Word file").optional().or(z.literal('')),
    price: z.coerce.number().min(0).default(0),
});

type FormData = z.infer<typeof formSchema>;

export default function AdminPage() {
  const { logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        title: "",
        description: "",
        category: "",
        type: "Docs",
        tags: "",
        coverUrl: "",
        gdocUrl: "",
        wordFileUrl: "",
        price: 0,
    }
  });

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const templateData: NewTemplateData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
    };
    
    try {
        await addTemplate(templateData);
        toast({
            title: "Template Uploaded!",
            description: `The template "${data.title}" has been successfully saved.`,
        });
        form.reset();
    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "Upload Failed",
            description: "There was an error saving the template. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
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
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Template Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Modern Resume" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="A short description of the template..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {categories.flatMap(cat => 
                                    cat.children ? cat.children.map(child => (
                                        <SelectItem key={child.id} value={child.name}>{child.name}</SelectItem>
                                    )) : <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                                )}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Template Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a type" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Docs">Docs</SelectItem>
                                    <SelectItem value="Sheets">Sheets</SelectItem>
                                    <SelectItem value="Slides">Slides</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                 />
              </div>

               <FormField
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tags (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., resume, modern, professional" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="coverUrl"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Cover Image URL</FormLabel>
                        <FormControl>
                        <Input placeholder="https://picsum.photos/300/400" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="gdocUrl"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Google Doc Link</FormLabel>
                        <FormControl>
                        <Input placeholder="https://docs.google.com/..." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
             <FormField
                control={form.control}
                name="wordFileUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Microsoft Word File URL (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/document.docx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
             <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Enter 0 for free" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Upload Template
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
