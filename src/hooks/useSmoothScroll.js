import { useContext } from "react";
import { SmoothScrollContext } from "../context/smooth-scroll-context";

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);

  if (!context) {
    throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>.");
  }

  return context;
}
