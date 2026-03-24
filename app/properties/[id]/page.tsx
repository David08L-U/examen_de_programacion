export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold">Property Details - {id}</h1>
      <p className="mt-4 text-muted-foreground">Property information will go here.</p>
    </div>
  );
}
