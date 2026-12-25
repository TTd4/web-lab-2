import Entry from "@/components/Entry";
export default async function Page() {
  const role = "admin";
  return <Entry edit role={role} />;
}
