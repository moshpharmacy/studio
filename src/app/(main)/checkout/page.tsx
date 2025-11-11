"use client";

import { useCart } from "@/hooks/use-cart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { bankDetails } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Banknote, Copy, ShoppingBag } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleCopyDetails = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
    });
  };

  const handlePlaceOrder = () => {
    // In a real app, this would save the order to a database
    clearCart();
    toast({
      title: "Order Placed!",
      description: "Your order has been received. Please make payment to confirm.",
      duration: 5000,
    });
    router.push("/");
  }

  if (cartItems.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center text-center py-20">
        <ShoppingBag className="h-20 w-20 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold font-headline">Your Cart is Empty</h1>
        <p className="text-muted-foreground mt-2">You can't checkout without any items in your cart.</p>
        <Button asChild className="mt-6">
          <Link href="/products">Go Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-headline font-bold mb-8 text-center">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">
                      {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <p>Total</p>
                  <p>
                    {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(cartTotal)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card className="bg-primary/10 border-primary">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Banknote className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle className="font-headline">Payment Details</CardTitle>
                  <CardDescription>Please make a manual bank transfer to the account below.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2 rounded-lg bg-background p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Bank Name</p>
                      <p className="font-semibold">{bankDetails.bankName}</p>
                    </div>
                  </div>
                  <Separator/>
                   <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Account Name</p>
                      <p className="font-semibold">{bankDetails.accountName}</p>
                    </div>
                  </div>
                  <Separator/>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Account Number</p>
                      <p className="font-semibold text-lg">{bankDetails.accountNumber}</p>
                    </div>
                     <Button variant="ghost" size="icon" onClick={() => handleCopyDetails(bankDetails.accountNumber)}>
                        <Copy className="h-4 w-4" />
                      </Button>
                  </div>
               </div>
               <p className="text-xs text-muted-foreground text-center">Once payment is made, your order will be processed. Use your name as payment reference.</p>
               <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
                 I've Made Payment, Place Order
               </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
