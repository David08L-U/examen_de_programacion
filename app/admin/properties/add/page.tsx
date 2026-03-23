"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";

export default function AddPropertyPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/admin" />}>Admin</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/admin" />}>Properties</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Add New</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#006655]">Add New Property</h1>
        <p className="text-muted-foreground mt-2">
          Create a new high-end property listing for the portfolio.
        </p>
      </div>

      <main className="grid gap-8" role="main">
        <div className="rounded-xl border border-dashed border-gray-200 p-20 text-center">
          <p className="text-muted-foreground">Form implementation in progress...</p>
        </div>
      </main>
    </div>
  );
}
