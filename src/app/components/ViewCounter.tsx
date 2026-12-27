"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

interface Props {
  postId: string;
  minVisible?: number;
}

export default function ViewCounter({ postId, minVisible = 30 }: Props) {
  const [count, setCount] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const key = `viewed:${postId}`;
    const alreadyViewed = (() => {
      try {
        if (sessionStorage.getItem(key)) return true;
        sessionStorage.setItem(key, "1");
        return false;
      } catch {
        return true;
      }
    })();

    const url = `/api/views/${encodeURIComponent(postId)}`;
    fetch(url, alreadyViewed ? undefined : { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: unknown } | null) => {
        if (data && typeof data.count === "number") {
          setCount(data.count);
        } else {
          setCount(null);
        }
      })
      .catch(() => setVisible(false));
  }, [postId]);

  if (!visible || count === null || count < minVisible) return null;

  return (
    <div className="inline-flex items-center gap-1.5 text-xs text-[#626b73] tabular-nums">
      <Eye size={13} aria-hidden="true" />
      <span>{count.toLocaleString("ja-JP")}回閲覧</span>
    </div>
  );
}
