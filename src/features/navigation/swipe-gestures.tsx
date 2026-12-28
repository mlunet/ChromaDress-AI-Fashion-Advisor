"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SECTION_TRANSITIONS } from "@/features/navigation/section-transition";
import { getSwipeDirection, getSwipeTarget } from "@/features/navigation/swipe";

/* Android uses swipes from the screen edges to go back. */
const EDGE = 32;

type Gesture = {
  x: number;
  y: number;
  /* Set when the finger started on an open sheet. */
  sheet: HTMLElement | null;
  dragging: boolean;
};

function scrollsSideways(element: Element | null): boolean {
  for (let node = element; node; node = node.parentElement) {
    if (
      node.scrollWidth > node.clientWidth &&
      /auto|scroll/.test(getComputedStyle(node).overflowX)
    ) {
      return true;
    }
  }

  return false;
}

function closeSheet(sheet: HTMLElement) {
  if (sheet instanceof HTMLDialogElement) sheet.close();
  else sheet.hidePopover();
}

function startGesture(event: TouchEvent): Gesture | null {
  const { target, touches } = event;

  if (touches.length !== 1 || !(target instanceof Element)) return null;

  const { clientX: x, clientY: y } = touches[0];
  const sheet = target.closest<HTMLElement>(".sheet");

  if (sheet) {
    // Only from the top of its content: otherwise the finger is scrolling it.
    if (sheet.scrollTop > 0 || sheet.dataset.locked) return null;
    return { x, y, sheet, dragging: false };
  }

  if (
    x < EDGE ||
    x > window.innerWidth - EDGE ||
    target.closest("dialog, [popover]") ||
    document.querySelector(".sheet:is([open], :popover-open)") ||
    scrollsSideways(target)
  ) {
    return null;
  }

  return { x, y, sheet: null, dragging: false };
}

/* Swipes between the two sections, and drags sheets down to close them. */
export function SwipeGestures() {
  const router = useRouter();

  useEffect(() => {
    let gesture: Gesture | null = null;

    function release() {
      const sheet = gesture?.sheet;

      // Without the inline styles, the CSS transition takes over.
      sheet?.style.removeProperty("transition");
      sheet?.style.removeProperty("translate");
      gesture = null;
    }

    function handleStart(event: TouchEvent) {
      release();
      gesture = startGesture(event);
    }

    function handleMove(event: TouchEvent) {
      if (!gesture?.sheet) return;

      const dx = event.touches[0].clientX - gesture.x;
      const dy = event.touches[0].clientY - gesture.y;

      if (!gesture.dragging) {
        if (dx === 0 && dy === 0) return;

        // Moving up or sideways is a scroll, not a drag.
        if (dy <= 0 || Math.abs(dx) > dy) {
          gesture = null;
          return;
        }

        gesture.dragging = true;
      }

      // Keeps the page behind the sheet still.
      if (event.cancelable) event.preventDefault();

      gesture.sheet.style.transition = "none";
      gesture.sheet.style.translate = `0 ${Math.max(dy, 0)}px`;
    }

    function handleEnd(event: TouchEvent) {
      if (!gesture) return;

      const { x, y, sheet } = gesture;
      const direction = getSwipeDirection(
        event.changedTouches[0].clientX - x,
        event.changedTouches[0].clientY - y,
      );

      release();

      if (sheet) {
        if (direction === "down") closeSheet(sheet);
        return;
      }

      const href = getSwipeTarget(window.location.pathname, direction);
      if (href) {
        router.push(href, { transitionTypes: [SECTION_TRANSITIONS[href]] });
      }
    }

    document.addEventListener("touchstart", handleStart, { passive: true });
    // Not passive, because a drag must be able to stop the scroll.
    document.addEventListener("touchmove", handleMove, { passive: false });
    document.addEventListener("touchend", handleEnd);
    document.addEventListener("touchcancel", release);

    return () => {
      document.removeEventListener("touchstart", handleStart);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("touchend", handleEnd);
      document.removeEventListener("touchcancel", release);
      release();
    };
  }, [router]);

  return null;
}
