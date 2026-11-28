"use client";
import dynamic from "next/dynamic";

const Pathfinder = dynamic(() => import("./Pathfinder"), {
  ssr: false,
  loading: () => <div className="h-72 border border-line bg-panel" aria-hidden />,
});

export default function Lab() {
  return <Pathfinder />;
}
