import type { Metadata } from "next";
import Perdido from "@/components/Perdido";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return <Perdido />;
}
