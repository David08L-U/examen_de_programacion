import { Navbar } from "@/components/Navbar";
import Link from 'next/link';

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto py-28 px-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Property Details - {id}</h1>
        <p className="text-muted-foreground">Property information will go here.</p>
      </main>
      
      <footer className="bg-background mt-auto border-t py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2026 LUXU Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Privacy</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Terms</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
