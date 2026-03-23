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
import { useParams } from "next/navigation";

export default function EditPropertyPage() {
  const params = useParams();
  const id = params.id;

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
              <BreadcrumbPage>Edit</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#19322F]">Edit Property</h1>
        <p className="text-[#5C706D] mt-2">
          Update the details of property #{id}.
        </p>
      </div>

      <main className="grid gap-8" role="main">
        <div className="rounded-xl border border-dashed border-gray-200 p-20 text-center">
          <p className="text-[#5C706D]">Form implementation in progress...</p>
        </div>
      </main>
    </div>
  );
}
