"use client";

import React from "react";

interface SplitHeadlineProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SplitHeadline({
  text,
  className = "",
  as: Tag = "h1",
}: SplitHeadlineProps) {
  return (
    <Tag className={className} data-enter>
      {text}
    </Tag>
  );
}
