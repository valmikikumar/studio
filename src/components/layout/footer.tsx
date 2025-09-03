import Link from "next/link";
import { Button } from "../ui/button";

export default function Footer() {
  return (
    <footer className="bg-background border-t mt-16 text-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-muted-foreground">
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Features</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary">Docs</Link></li>
                <li><Link href="#" className="hover:text-primary">Slides</Link></li>
                <li><Link href="#" className="hover:text-primary">Sheets</Link></li>
                <li><Link href="#" className="hover:text-primary">Forms</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Explore</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary">Design</Link></li>
                <li><Link href="#" className="hover:text-primary">Pro</Link></li>
                <li><Link href="#" className="hover:text-primary">Business</Link></li>
                <li><Link href="#" className="hover:text-primary">Education</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Community</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary">Creators</Link></li>
                <li><Link href="#" className="hover:text-primary">Affiliates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary">About</Link></li>
                <li><Link href="#" className="hover:text-primary">Careers</Link></li>
                <li><Link href="/admin" className="hover:text-primary">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Support</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
              </ul>
            </div>
        </div>
      </div>
       <div className="border-t">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
            <div className="flex space-x-4 mb-4 md:mb-0">
                <span>© {new Date().getFullYear()} GDOC</span>
                <Link href="#" className="hover:text-primary">Terms</Link>
                <Link href="#" className="hover:text-primary">Privacy</Link>
            </div>
            <Button variant="outline" size="sm">English (United States)</Button>
        </div>
      </div>
    </footer>
  );
}
