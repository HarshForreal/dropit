"use client";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils/cn";
import type { ModalProps } from "@/lib/types";

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Modal"
      tabIndex={-1}
    >
      <div
        className={cn(
          "bg-white p-5 rounded-lg shadow-lg w-full max-w-md",
          "focus:outline-none"
        )}
        role="document"
        tabIndex={0}
      >
        {children}
        <button
          onClick={onClose}
          className="w-full mt-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition font-medium"
          aria-label="Close modal"
          tabIndex={0}
        >
          Close
        </button>
      </div>
    </div>
  );
};
