"use server";
import { write } from "@/lib/api";
import { draft, update, idSchema, type Draft } from "@/lib/model";
export async function save(input: Draft, id?: number) {
  const parsed =
    id === undefined
      ? draft.safeParse(input)
      : update.safeParse({ ...input, id });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  try {
    return { id: await write(id, draft.parse(parsed.data)) };
  } catch {
    return { error: "Не удалось сохранить публикацию. Повторите попытку." };
  }
}
export async function remove(id: number) {
  if (!idSchema.safeParse(id).success) return "Некорректный номер";
  try {
    await write(id);
    return "";
  } catch {
    return "Не удалось удалить публикацию";
  }
}
