"use client";

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  price: number;
  qty: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  date: string;
  time: string;
  items: TransactionItem[];
  total: number;
}

interface AppState {
  products: Product[];
  transactions: Transaction[];
  addProduct: (name: string, category: string, price: number, stock: number) => string | null;
  completeTransaction: (items: TransactionItem[], total: number) => Transaction;
}

const defaultProducts: Product[] = [
  { id: "P001", name: "Kopi Hitam", category: "Minuman", price: 15000, stock: 20 },
  { id: "P002", name: "Kopi Susu", category: "Minuman", price: 18000, stock: 15 },
  { id: "P003", name: "Teh Manis", category: "Minuman", price: 10000, stock: 25 },
  { id: "P004", name: "Teh Tawar", category: "Minuman", price: 8000, stock: 25 },
  { id: "P005", name: "Air Mineral", category: "Minuman", price: 5000, stock: 30 },
  { id: "P006", name: "Jus Jeruk", category: "Minuman", price: 12000, stock: 12 },
  { id: "P007", name: "Nasi Goreng", category: "Makanan", price: 25000, stock: 10 },
  { id: "P008", name: "Mie Ayam", category: "Makanan", price: 20000, stock: 8 },
  { id: "P009", name: "Nasi Kucing", category: "Makanan", price: 8000, stock: 15 },
  { id: "P010", name: "Roti Bakar", category: "Makanan", price: 12000, stock: 6 },
  { id: "P011", name: "Kentang Goreng", category: "Makanan", price: 15000, stock: 3 },
  { id: "P012", name: "Sosis Goreng", category: "Makanan", price: 10000, stock: 0 },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable
  }
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage("kasir_products", defaultProducts)
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadFromStorage("kasir_transactions", [])
  );

  useEffect(() => {
    saveToStorage("kasir_products", products);
  }, [products]);

  useEffect(() => {
    saveToStorage("kasir_transactions", transactions);
  }, [transactions]);

  const addProduct = useCallback(
    (name: string, category: string, price: number, stock: number): string | null => {
      const trimmedName = name.trim();
      const trimmedCategory = category.trim();
      if (!trimmedName) return "Nama barang tidak boleh kosong";
      if (!trimmedCategory) return "Kategori tidak boleh kosong";
      if (price < 0) return "Harga jual tidak boleh bernilai negatif atau kurang dari Rp 0";
      if (stock < 0) return "Stok tidak boleh negatif";

      const duplicate = products.find(
        (p) => p.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (duplicate) return "Nama produk sudah ada";

      const id = `P${String(products.length + 1).padStart(3, "0")}`;
      setProducts((prev) => [
        ...prev,
        { id, name: trimmedName, category: trimmedCategory, price, stock },
      ]);
      return null;
    },
    [products]
  );

  const completeTransaction = useCallback(
    (items: TransactionItem[], total: number): Transaction => {
      const now = new Date();
      const tx: Transaction = {
        id: `TRX-${String(transactions.length + 1).padStart(3, "0")}`,
        date: now.toISOString().split("T")[0],
        time: now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        items,
        total,
      };

      setTransactions((prev) => [...prev, tx]);

      setProducts((prev) =>
        prev.map((p) => {
          const item = items.find((i) => i.productId === p.id);
          if (item) {
            return { ...p, stock: p.stock - item.qty };
          }
          return p;
        })
      );

      return tx;
    },
    [transactions.length]
  );

  return (
    <AppContext.Provider value={{ products, transactions, addProduct, completeTransaction }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
