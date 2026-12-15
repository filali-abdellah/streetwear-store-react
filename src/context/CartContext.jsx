import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'monolith-supply-cart-v1';

// A cart line is one product in one size: { productId, size, qty }
function lineKey(line) {
  return `${line.productId}__${line.size}`;
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { productId, size, qty } = action;
      const key = lineKey({ productId, size });
      const existing = state.find((line) => lineKey(line) === key);
      if (existing) {
        return state.map((line) =>
          lineKey(line) === key ? { ...line, qty: line.qty + qty } : line,
        );
      }
      return [...state, { productId, size, qty }];
    }
    case 'SET_QTY': {
      const { productId, size, qty } = action;
      if (qty <= 0) {
        return state.filter((line) => lineKey(line) !== lineKey({ productId, size }));
      }
      return state.map((line) =>
        lineKey(line) === lineKey({ productId, size }) ? { ...line, qty } : line,
      );
    }
    case 'REMOVE':
      return state.filter(
        (line) => lineKey(line) !== lineKey({ productId: action.productId, size: action.size }),
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line) =>
        line &&
        typeof line.productId === 'string' &&
        typeof line.size === 'string' &&
        Number.isFinite(line.qty) &&
        line.qty > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable (private mode, quota) — the cart still
      // works for the current session, it just will not persist.
    }
  }, [lines]);

  const value = useMemo(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.qty, 0),
      addItem: (productId, size, qty = 1) =>
        dispatch({ type: 'ADD', productId, size, qty }),
      setQty: (productId, size, qty) =>
        dispatch({ type: 'SET_QTY', productId, size, qty }),
      removeItem: (productId, size) =>
        dispatch({ type: 'REMOVE', productId, size }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    }),
    [lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
