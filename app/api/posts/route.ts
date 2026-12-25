import { list } from "@/lib/api";
import { z } from "zod";
export async function GET(request: Request) {
  const query = z
    .object({
      q: z.string().trim().max(100).default(""),
      skip: z.coerce.number().int().min(0).default(0),
    })
    .safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!query.success)
    return Response.json({ error: "Некорректный запрос" }, { status: 400 });
  try {
    return Response.json(await list(query.data.q, query.data.skip));
  } catch {
    return Response.json({ error: "Лента недоступна" }, { status: 502 });
  }
}
