"use client";
import { useState } from "react";
import { result, type Post, type Role } from "@/lib/model";
import { useFeed } from "@/lib/store";
import Card from "./Card";
export default function Feed({
  initial,
  role,
}: {
  initial: { posts: Post[]; total: number };
  role: Role;
}) {
  const [page, setPage] = useState({
    ...initial,
    q: "",
    skip: initial.posts.length,
  });
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const changes = useFeed((s) => s.changes);
  async function load(q: string, more = false) {
    setPending(more ? "Загружаем ещё…" : "Обновляем ленту…");
    setError("");
    try {
      const skip = more ? page.skip : 0;
      const res = await fetch(
        "/api/posts?" + new URLSearchParams({ q, skip: String(skip) }),
      );
      if (!res.ok) throw Error();
      const data = result.parse(await res.json());
      setPage({
        q,
        posts: more ? [...page.posts, ...data.posts] : data.posts,
        skip: data.posts.length ? skip + data.posts.length : data.total,
        total: data.total,
      });
    } catch {
      setError("Не удалось обновить ленту. Попробуйте ещё раз.");
    } finally {
      setPending("");
    }
  }
  const visible = new Map(page.posts.map((p) => [p.id, p]));
  for (const [id, p] of Object.entries(changes)) {
    visible.delete(Number(id));
    if (
      p &&
      (p.title + " " + p.body).toLowerCase().includes(page.q.toLowerCase())
    )
      visible.set(p.id, p);
  }
  const posts = [...visible.values()].sort((a, b) => a.id - b.id);
  return (
    <>
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          if (!pending)
            void load(String(new FormData(e.currentTarget).get("q")).trim());
        }}
      >
        <input
          type="search"
          className="search"
          aria-label="Поиск"
          name="q"
          maxLength={100}
          placeholder="Поиск по публикациям"
        />
        <button className="secondary" disabled={!!pending}>
          Найти
        </button>
        <button
          className="reset"
          type="reset"
          disabled={!!pending}
          onClick={() => load("")}
        >
          Сбросить
        </button>
      </form>
      {pending && <p role="status">{pending}</p>}
      {error && <p role="alert">{error}</p>}
      {!posts.length && !pending && !error && (
        <p className="empty">Публикаций не найдено</p>
      )}
      <div className="post-grid">
        {posts.map((post) => (
          <Card key={post.id} post={post} role={role} />
        ))}
      </div>
      {page.skip < page.total && (
        <button
          disabled={!!pending}
          className="secondary more"
          onClick={() => load(page.q, true)}
        >
          Загрузить ещё
        </button>
      )}
    </>
  );
}
