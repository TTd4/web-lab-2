import { notFound } from "next/navigation";
import { one } from "@/lib/api";
import { idSchema } from "@/lib/model";
import Entry from "@/components/Entry";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const role = "admin";
  const id = Number((await params).id);
  if (!idSchema.safeParse(id).success) notFound();
  return <Entry role={role} edit={false} id={id} initial={await one(id)} />;
}
