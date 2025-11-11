import Link from "next/link";
import { Package2 } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="absolute top-4 left-4">
            <Link href="/" className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary">
                &larr; Back to shop
            </Link>
        </div>
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
            <Link href="/" className="flex items-center space-x-2">
                <Package2 className="h-8 w-8 text-primary" />
                <span className="font-bold text-2xl font-headline">Mosh Pharmacy & Supermarket</span>
            </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
