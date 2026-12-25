"use client";
import { create } from "zustand";
import type { Post } from "./model";
type State = {
  changes: Record<number, Post | null>;
  put: (id: number, value: Post | null) => void;
};
export const useFeed = create<State>((set) => ({
  changes: {},
  put: (id, value) => set((s) => ({ changes: { ...s.changes, [id]: value } })),
}));
