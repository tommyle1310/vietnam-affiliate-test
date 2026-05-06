"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";

export function useSearch() {
  const [inputValue, setInputValue] = useState("");
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);
  const router = useRouter();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;
    setSearchQuery(inputValue.trim());
    router.push("/detail");
  }

  return { inputValue, handleChange, handleSubmit };
}
