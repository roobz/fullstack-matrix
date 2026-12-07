export const replaceChildrenKeepingFocus = (container, children, fallback) => {
  const active = document.activeElement;
  const hadFocus = container.contains(active);
  container.replaceChildren(...children);
  if (hadFocus) {
    (document.getElementById(active.id) ?? fallback).focus();
  }
};