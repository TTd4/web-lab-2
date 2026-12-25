"use client";
import { useState } from "react";
import { draft, type Draft, type Post } from "@/lib/model";
export default function PostForm({
  post,
  onSave,
}: {
  post?: Post;
  onSave: (data: Draft) => Promise<string | undefined>;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = draft.safeParse({
      title: form.get("title"),
      body: form.get("body"),
      tags: String(form.get("tags"))
        .split(",")
        .map((t) => t.trim().replace(/^#/, ""))
        .filter(Boolean),
    });
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues)
        fields[String(issue.path[0])] ??= issue.message;
      setErrors(fields);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const error = await onSave(parsed.data);
      if (error) setErrors({ form: error });
    } catch {
      setErrors({ form: "Ошибка соединения" });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="modal" onSubmit={submit}>
      <h2>{post ? "Редактирование" : "Новая публикация"}</h2>
      <label>
        Заголовок
        <input name="title" defaultValue={post?.title} />
      </label>
      {errors.title && <div role="alert">{errors.title}</div>}
      <label>
        Текст
        <textarea name="body" rows={7} defaultValue={post?.body} />
      </label>
      {errors.body && <div role="alert">{errors.body}</div>}
      <label>
        Теги через запятую
        <input name="tags" defaultValue={post?.tags.join(", ")} />
      </label>
      {errors.tags && <div role="alert">{errors.tags}</div>}
      {errors.form && <div role="alert">{errors.form}</div>}
      <button className="primary" disabled={busy}>
        {busy ? "Сохраняем…" : "Сохранить"}
      </button>
    </form>
  );
}
