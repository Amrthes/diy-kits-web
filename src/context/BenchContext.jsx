import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'build-it-robotics-bench-v1';

const BenchContext = createContext(null);

function loadInitialItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.id === 'string' && typeof item.quantity === 'number' && item.quantity > 0
    );
  } catch {
    return [];
  }
}

const initialState = {
  items: loadInitialItems(),
  isDrawerOpen: false,
  isPreorderOpen: false,
};

function benchReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const kit = action.payload;
      const existing = state.items.find((item) => item.id === kit.id);
      const nextItems = existing
        ? state.items.map((item) =>
            item.id === kit.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...state.items, { ...kit, quantity: 1 }];
      return {
        ...state,
        items: nextItems,
        isDrawerOpen: true,
      };
    }

    case 'INCREMENT': {
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
    }

    case 'DECREMENT': {
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case 'CLEAR_BENCH': {
      return {
        ...state,
        items: [],
      };
    }

    case 'OPEN_DRAWER': {
      return { ...state, isDrawerOpen: true };
    }

    case 'CLOSE_DRAWER': {
      return { ...state, isDrawerOpen: false };
    }

    case 'OPEN_PREORDER': {
      return { ...state, isDrawerOpen: false, isPreorderOpen: true };
    }

    case 'CLOSE_PREORDER': {
      return { ...state, isPreorderOpen: false };
    }

    default:
      return state;
  }
}

export function BenchProvider({ children }) {
  const [state, dispatch] = useReducer(benchReducer, initialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [state.items]);

  const totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items: state.items,
    totalCount,
    isDrawerOpen: state.isDrawerOpen,
    isPreorderOpen: state.isPreorderOpen,
    addItem: (kit) => dispatch({ type: 'ADD_ITEM', payload: kit }),
    incrementItem: (id) => dispatch({ type: 'INCREMENT', payload: id }),
    decrementItem: (id) => dispatch({ type: 'DECREMENT', payload: id }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
    clearBench: () => dispatch({ type: 'CLEAR_BENCH' }),
    openDrawer: () => dispatch({ type: 'OPEN_DRAWER' }),
    closeDrawer: () => dispatch({ type: 'CLOSE_DRAWER' }),
    openPreorder: () => dispatch({ type: 'OPEN_PREORDER' }),
    closePreorder: () => dispatch({ type: 'CLOSE_PREORDER' }),
  };

  return <BenchContext.Provider value={value}>{children}</BenchContext.Provider>;
}

export function useBench() {
  const ctx = useContext(BenchContext);
  if (!ctx) {
    throw new Error('useBench must be used within a BenchProvider');
  }
  return ctx;
}
