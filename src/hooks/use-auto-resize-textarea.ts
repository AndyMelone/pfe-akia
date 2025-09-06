"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseAutoResizeTextareaProps {
  minHeight: number;
  maxHeight: number;
}

export const useAutoResizeTextarea = ({
  minHeight,
  maxHeight,
}: UseAutoResizeTextareaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [height, setHeight] = useState(`${minHeight}px`);

  const adjustHeight = useCallback(
    (force = false) => {
      if (!textareaRef.current) return;

      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);

      if (force || Number.parseInt(height) !== newHeight) {
        setHeight(`${newHeight}px`);
        textareaRef.current.style.height = `${newHeight}px`;
      }
    },
    [height, maxHeight, minHeight]
  );

  useEffect(() => {
    adjustHeight(true);
  }, [adjustHeight]);

  return { textareaRef, adjustHeight, height };
};
