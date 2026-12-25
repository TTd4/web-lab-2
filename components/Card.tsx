"use client";
import Link from "next/link";
import { useState } from "react";
import { remove } from "@/app/actions";
import { useFeed } from "@/lib/store";
import type { Post, Role } from "@/lib/model";
import Actions from "./Actions";
export default function Card({
  post,
  role,
  full = false,
}: {
  post: Post;
  role: Role;
  full?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const put = useFeed((s) => s.put);
  const url = "/posts/" + post.id;
  async function erase() {
    if (!confirm("Удалить публикацию «" + post.title + "»?")) return;
    setBusy(true);
    try {
      const message = await remove(post.id);
      if (message) setError(message);
      else put(post.id, null);
    } catch {
      setError("Ошибка соединения");
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className={full ? "post-card full" : "post-card"}>
      <div className="card-content">
        {full ? (
          <h1>{post.title}</h1>
        ) : (
          <h2>
            <Link href={url}>{post.title}</Link>
          </h2>
        )}
        <p>{post.body}</p>
        <div className="card-bottom">
          <span className="author">Автор №{post.userId}</span>
          <div className="tags">
            {post.tags.map((tag) => (
              <span className="tag" key={tag}>
                #{tag}
              </span>
            ))}
          </div>
          {role && (
            <Link className="icon-button" href={url + "/edit"}>
              Изменить
            </Link>
          )}
          <Actions role={role} busy={busy} onDelete={erase} />
        </div>
        {error && <div role="alert">{error}</div>}
      </div>
    </article>
  );
}
