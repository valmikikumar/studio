
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock data for most downloaded templates
const mostDownloaded = [
  { id: '67', title: 'Classic Resume', category: 'Resumes', downloads: 12503 },
  { id: '13', title: 'Minimalist Resume', category: 'Resumes', downloads: 11045 },
  { id: '16', title: 'Modern Business Invoice', category: 'Invoices', downloads: 9872 },
  { id: '45', title: 'Business Plan', category: 'Business Plans', downloads: 8530 },
  { id: '14', title: 'Startup Pitch Deck', category: 'Slides', downloads: 7601 },
];

export default function MostDownloadedPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Most Downloaded Templates</CardTitle>
          <CardDescription>A list of the most popular templates by download count.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Downloads</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mostDownloaded.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="font-medium">{template.title}</TableCell>
                  <TableCell>
                     <Badge variant='outline'>{template.category}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{template.downloads.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
