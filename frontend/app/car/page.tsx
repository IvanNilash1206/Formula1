"use client";

import dynamic from "next/dynamic";

const CarScene = dynamic(
  () => import("@/components/three/CarScene"),
  { ssr: false }
);

export default function CarPage() {
  return (
    <div className="h-[calc(100vh-64px)]">
      <CarScene />
    </div>
  );
}
