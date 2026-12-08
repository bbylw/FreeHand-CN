/**
 * 按需条件加载 Modern Web 特性 Polyfill（绝不无条件加载）
 * 并提供跨浏览器 <dialog> 顶层退出动画与 light-dismiss 回退。
 */

export function initFeaturePolyfills(): void {
  if (typeof window === "undefined") return;

  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    void import("@oddbird/popover-polyfill");
  }

  if (!Object.hasOwn(HTMLElement.prototype, "focusGroup")) {
    void import("@microsoft/focusgroup-polyfill").then((mod) => {
      if (typeof mod.polyfillBodyAndObserve === "function") {
        mod.polyfillBodyAndObserve();
      }
    });
  }
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  if (getComputedStyle(probe).display === "none") {
    probe.remove();
    return false;
  }
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(
    typeof window !== "undefined" &&
    window.CSS?.supports?.("overlay", "auto") &&
    canTransitionDisplay(),
  );
}

/**
 * 在不支持 overlay / 离散 display 过渡的浏览器中，通过 data-closing 等待动画完成后再 close()。
 */
export async function closeDialogSmoothly(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise<void>((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

/**
 * 为不支持 closedBy="any" 的浏览器（如 Safari）提供安全的点击外部关闭回退。
 */
export function attachDialogLightDismiss(
  dialog: HTMLDialogElement,
  onDismiss: () => void,
): () => void {
  if ("closedBy" in HTMLDialogElement.prototype) {
    return () => {};
  }

  let pressedOutside = false;
  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handlePointerDown = (e: PointerEvent) => {
    pressedOutside = isOutside(e);
  };
  const handlePointerUp = (e: PointerEvent) => {
    if (pressedOutside && isOutside(e)) {
      onDismiss();
    }
    pressedOutside = false;
  };

  dialog.addEventListener("pointerdown", handlePointerDown);
  dialog.addEventListener("pointerup", handlePointerUp);

  return () => {
    dialog.removeEventListener("pointerdown", handlePointerDown);
    dialog.removeEventListener("pointerup", handlePointerUp);
  };
}
