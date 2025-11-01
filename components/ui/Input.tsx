"use client";
import React from "react";
import { cn } from "@/lib/utils/cn";
import type { InputProps } from "@/lib/types";

export const Input = ({ className, ...props }: InputProps) => {
  return (
    <input
      className={cn(
        "border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 outline-none",
        className
      )}
      {...props}
    />
  );
};
