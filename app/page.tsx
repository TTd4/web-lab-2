import { connection } from "next/server";
import { list } from "@/lib/api";
import Feed from "@/components/Feed";
export default async function Page() {
  await connection();
  const role = "admin";
  return <Feed initial={await list("", 0)} role={role} />;
}
