export default function CollectionsPage() {
  return (
    <main className="container mx-auto py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Curated Collections</h1>
        <p className="text-muted-foreground text-lg max-w-[600px] mb-8">
          We are hand-picking the most exclusive properties for our seasonal collections. Check back soon.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-[4/5] bg-muted rounded-2xl animate-pulse flex items-center justify-center border-2 border-dashed border-border">
              <span className="text-muted-foreground font-medium italic">Collection 0{i}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
