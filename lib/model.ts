import { z } from "zod";
export const idSchema = z
  .number()
  .int()
  .refine((n) => n !== 0);
export const draft = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Введите хотя бы 3 символа")
      .max(180, "До 180 символов"),
    body: z
      .string()
      .trim()
      .min(10, "Введите хотя бы 10 символов")
      .max(5000, "До 5000 символов"),
    tags: z
      .array(
        z
          .string()
          .trim()
          .min(1, "Пустой тег")
          .max(40, "Тег не должен превышать 40 символов"),
      )
      .max(5, "До пяти тегов")
      .refine(
        (tags) =>
          new Set(tags.map((t) => t.toLowerCase())).size === tags.length,
        "Теги не должны повторяться",
      ),
  })
  .refine((data) => data.title.toLowerCase() !== data.body.toLowerCase(), {
    path: ["body"],
    message: "Текст не должен повторять заголовок",
  });
export const update = draft.safeExtend({ id: idSchema });
export const recordSchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  body: z.string(),
  tags: z.array(z.string()),
  userId: z.number().int(),
});
export const result = z.object({
  posts: z.array(recordSchema),
  total: z.number().int().nonnegative(),
});
export type Post = z.infer<typeof recordSchema>;
export type Draft = z.infer<typeof draft>;
export type Role = "admin" | "user" | null;
export const limit = 9;
