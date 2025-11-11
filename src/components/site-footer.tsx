import Link from "next/link";
import { Package2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
                <Package2 className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Mosh Pharmacy & Supermarket</span>
            </Link>
            <p className="text-sm text-muted-foreground">Your trusted source for pharmacy and supermarket needs in Nigeria.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 font-headline">Shop</h3>
            <ul className="space-y-2 text-sm">
                <li><Link href="/products?type=supermarket" className="text-muted-foreground hover:text-primary">Supermarket</Link></li>
                <li><Link href="/products?type=pharmacy" className="text-muted-foreground hover:text-primary">Pharmacy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 font-headline">Account</h3>
            <ul className="space-y-2 text-sm">
                <li><Link href="/auth/login" className="text-muted-foreground hover:text-primary">Login / Register</Link></li>
                <li><Link href="/checkout" className="text-muted-foreground hover:text-primary">My Cart</Link></li>
                <li><Link href="/prescriptions" className="text-muted-foreground hover:text-primary">My Prescriptions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 font-headline">Contact Us</h3>
            <p className="text-sm text-muted-foreground">
                123 Healthway, Lagos, Nigeria<br/>
                info@moshmarket.com<br/>
                +234 123 456 7890
            </p>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Mosh Pharmacy & Supermarket. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
