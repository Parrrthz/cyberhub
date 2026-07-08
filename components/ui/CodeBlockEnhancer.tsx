"use client";

import { useEffect } from "react";

const enhancedAttribute = "data-cyberhub-terminal";

export default function CodeBlockEnhancer() {
  useEffect(() => {
    const enhance = (root: ParentNode = document) => {
      root.querySelectorAll<HTMLPreElement>("pre:not([data-cyberhub-terminal])").forEach((pre) => {
        pre.setAttribute(enhancedAttribute, "true");

        const toolbar = document.createElement("div");
        toolbar.className = "terminal-toolbar";
        toolbar.setAttribute("aria-hidden", "true");

        const dots = document.createElement("span");
        dots.className = "terminal-dots";

        const label = document.createElement("span");
        label.className = "terminal-label";
        label.textContent = "Terminal";

        const button = document.createElement("button");
        button.type = "button";
        button.className = "terminal-copy";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");

        button.addEventListener("click", async () => {
          const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
          try {
            await navigator.clipboard.writeText(code.trim());
            button.textContent = "Copied";
            window.setTimeout(() => { button.textContent = "Copy"; }, 1600);
          } catch {
            button.textContent = "Select code";
            window.setTimeout(() => { button.textContent = "Copy"; }, 1600);
          }
        });

        toolbar.append(dots, label, button);
        pre.before(toolbar);
      });
    };

    enhance();
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) enhance(node);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
