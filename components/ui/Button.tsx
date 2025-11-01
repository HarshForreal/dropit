"use client";
import React from "react";
import { cn } from "@/lib/utils/cn";
import type { ButtonProps } from "@/lib/types";

export const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        "px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
