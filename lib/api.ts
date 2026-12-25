import "server-only";
import { recordSchema, result, limit, type Draft } from "./model";
const base = "https://dummyjson.com/posts";
async function read(path: string) {
  const response = await fetch(base + path, {
    next: { revalidate: 120 },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw Error("Ошибка загрузки");
  return response.json();
}
export async function list(q: string, skip: number) {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });
  if (q) params.set("q", q);
  return result.parse(await read((q ? "/search" : "") + "?" + params));
}
export async function one(id: number) {
  if (id < 0) return null;
  return recordSchema.parse(await read("/" + id));
}
// DummyJSON не сохраняет новые записи. Отрицательные ID существуют только в этой вкладке.
export async function write(id: number | undefined, data?: Draft) {
  if (id !== undefined && id < 0) return id;
  const response = await fetch(base + (id ? "/" + id : "/add"), {
    method: !data ? "DELETE" : id ? "PATCH" : "POST",
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(id ? data : { ...data, userId: 1 }) : undefined,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw Error("Ошибка записи");
  const saved = await response.json();
  if (!Number.isInteger(saved.id)) throw Error("Нет номера");
  return id ?? -Date.now();
}
