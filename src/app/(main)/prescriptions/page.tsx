import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { prescriptions } from "@/lib/data";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function PrescriptionsPage() {
  const adminWhatsAppNumber = "2348012345678"; // Placeholder
  const whatsAppUrl = `https://wa.me/${adminWhatsAppNumber}?text=Hello, I would like to request a new prescription.`;

  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle className="font-headline text-2xl">My Prescriptions</CardTitle>
              <CardDescription>View your prescription history and request new ones.</CardDescription>
            </div>
            <Button asChild>
              <Link href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Request New Prescription
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptions.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.date}</TableCell>
                  <TableCell>{p.items.join(', ')}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={p.status === 'Fulfilled' ? 'default' : 'secondary'} className={p.status === 'Fulfilled' ? 'bg-green-100 text-green-800' : ''}>
                      {p.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">
                Click the "Request New Prescription" button to be redirected to our admin's WhatsApp for immediate assistance.
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
