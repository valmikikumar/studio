import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-400 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <span className="font-bold text-2xl text-white">GDOC</span>
              </Link>
              <p className="text-sm max-w-xs">
                The most comprehensive online collection of templates for Google Docs, Slides, & Sheets.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></Link>
                <Link href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></Link>
                <Link href="#" className="text-gray-400 hover:text-white"><Instagram size={20} /></Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Links</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white">Cookie Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms & Conditions</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white">About</Link></li>
                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                <li><Link href="#" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
        </div>
      </div>
       <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4 text-center text-sm">
            Copyright © {new Date().getFullYear()} GDOC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
