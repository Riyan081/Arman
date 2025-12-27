"use client";
import { usePathname } from "next/navigation";
import Menu from "./Menu";
import React from "react";

export default function ConditionalMenu(): React.ReactElement | null {
  const pathname = usePathname();
  if (pathname && pathname.startsWith("/work")) return null;
  return <Menu />;
}
