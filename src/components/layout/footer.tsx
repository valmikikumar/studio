import { Palette } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4 py-12">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center space-x-2 mb-4">
            <Palette className="h-6 w-6 text-primary" />
            <span className="font-bold text-foreground">TemplateFlow</span>
          </Link>
          <p className="text-sm">
            High-quality templates to kickstart your next project.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Templates</h4>
          <ul className="space-y-2">
            <li><Link href="/templates/resumes" className="hover:text-primary">Resumes</Link></li>
            <li><Link href="/templates/presentations" className="hover:text-primary">Presentations</Link></li>
            <li><Link href="/templates/planners" className="hover:text-primary">Planners</Link></li>
            <li><Link href="/templates/invoices" className="hover:text-primary">Invoices</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Company</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Legal</h4>
          <ul className="space-y-2">
            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
            <li><Link href="/license" className="hover:text-primary">License</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 text-center text-sm">
          &copy; {new Date().getFullYear()} TemplateFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
