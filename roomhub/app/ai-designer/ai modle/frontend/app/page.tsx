"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.push("/design-test");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">AI 室內設計生成器</h1>
        <p className="text-gray-600">正在跳轉至設計頁面...</p>
      </div>
    </div>
  );
}
