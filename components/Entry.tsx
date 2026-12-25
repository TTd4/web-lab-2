"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { save } from "@/app/actions";
import { useFeed } from "@/lib/store";
import type { Post, Role } from "@/lib/model";
import PostForm from "./PostForm";
import Card from "./Card";
export default function Entry({
  id,
  initial,
  edit,
  role,
}: {
  id?: number;
  initial?: Post | null;
  edit?: boolean;
  role: Role;
}) {
  const { changes, put } = useFeed();
  const post = id && id in changes ? changes[id] : initial;
  const router = useRouter();
  return (
    <div className="entry">
      <Link href="/">← К публикациям</Link>
      {id && !post ? (
        <p className="empty">
          {id in changes ? "Публикация удалена" : "Публикация недоступна"}
        </p>
      ) : edit ? (
        <PostForm
          post={post ?? undefined}
          onSave={async (data) => {
            const response = await save(data, id);
            if (!response.id) return response.error;
            put(response.id, {
              ...data,
              id: response.id,
              userId: post?.userId ?? 1,
            });
            router.push("/posts/" + response.id);
          }}
        />
      ) : (
        post && <Card post={post} full role={role} />
      )}
    </div>
  );
}
