"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";

export interface CartLine {
  name: string;
  price: number;
  qty: number;
}

type Action =
  | { type: "add"; name: string; price: number }
  | { type: "dec"; name: string }
  | { type: "remove"; name: string }
  | { type: "clear" }
  | { type: "load"; lines: CartLine[] };

function reducer(state: CartLine[], a: Action): CartLine[] {
  switch (a.type) {
    case "add": {
      const found = state.find((l) => l.name === a.name);
      if (found) {
        return state.map((l) =>
          l.name === a.name ? { ...l, qty: Math.min(l.qty + 1, 50) } : l,
        );
      }
      return [...state, { name: a.name, price: a.price, qty: 1 }];
    }
    case "dec":
      return state
        .map((l) => (l.name === a.name ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0);
    case "remove":
      return state.filter((l) => l.name !== a.name);
    case "clear":
      return [];
    case "load":
      return a.lines;
  }
}

interface CartApi {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (name: string, price: number) => void;
  dec: (name: string) => void;
  remove: (name: string) => void;
  clear: () => void;
}

const Ctx = createContext<CartApi | null>(null);
const KEY = "egg-press-cart-v1";

function isLines(v: unknown): v is CartLine[] {
  return (
    Array.isArray(v) &&
    v.every(
      (l) =>
        typeof l === "object" &&
        l !== null &&
        typeof (l as CartLine).name === "string" &&
        typeof (l as CartLine).price === "number" &&
        typeof (l as CartLine).qty === "number",
    )
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, []);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isLines(parsed)) dispatch({ type: "load", lines: parsed });
      }
    } catch {
      /* storage unavailable: start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready]);

  const add = useCallback(
    (name: string, price: number) => dispatch({ type: "add", name, price }),
    [],
  );
  const dec = useCallback((name: string) => dispatch({ type: "dec", name }), []);
  const remove = useCallback(
    (name: string) => dispatch({ type: "remove", name }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartApi>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
      open,
      setOpen,
      add,
      dec,
      remove,
      clear,
    }),
    [lines, open, add, dec, remove, clear],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartApi {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
