"use client";
import type { Role } from "@/lib/model";
export default function Actions({
  role,
  onDelete,
  busy,
}: {
  role: Role;
  onDelete: () => void;
  busy: boolean;
}) {
  return role === "admin" ? (
    <button className="icon-button delete" disabled={busy} onClick={onDelete}>
      {busy ? "Удаляем…" : "Удалить"}
    </button>
  ) : null;
}
