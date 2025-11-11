import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { bankDetails } from "@/lib/data";

export default function AdminSettingsPage() {
  // In a real app, this would be a form that updates the database.
  // For this scaffold, we'll just display the current details from lib/data.ts
  
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>Manage your website settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
            <h3 className="font-semibold font-headline text-lg">Bank Account Details</h3>
            <div className="space-y-2">
                <Label htmlFor="bankName">Bank Name</Label>
                <Input id="bankName" defaultValue={bankDetails.bankName} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="accountName">Account Name</Label>
                <Input id="accountName" defaultValue={bankDetails.accountName} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input id="accountNumber" defaultValue={bankDetails.accountNumber} />
            </div>
        </form>
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  );
}
