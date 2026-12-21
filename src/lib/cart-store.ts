import { useSyncExternalStore } from "react";
import { sanitizeCart, type CartLine } from "./cart";

// The cart lives in this browser only (no accounts); every tab of the site shares it.
const STORAGE_KEY = "neha-lifestyle-cart-v1";
const EMPTY: CartLine[] = [];
let cache: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (!loaded) {
    loaded = true;
    try {
      cache = sanitizeCart(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      loaded = false;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// Call from event handlers only.
export function updateCart(change: (lines: CartLine[]) => CartLine[]) {
  cache = change(read());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Storage can be blocked (private mode); the cart then lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

// Empty on the server and during hydration, then the saved cart.
export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
