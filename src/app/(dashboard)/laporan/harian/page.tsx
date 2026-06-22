"use client";

import { useState } from "react";
import { useApp, Transaction } from "@/contexts/AppContext";
import Table from "@/components/Table";

export default function LaporanHarianPage() {
  const { products, transactions } = useApp();
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const today = new Date().toISOString().split("T")[0];
  const todayTransactions = transactions.filter((t) => t.date === today);

  const totalRevenue = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalTransactions = todayTransactions.length;
  const avgTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  const txColumns = [
    { key: "id", header: "ID Transaksi" },
    { key: "time", header: "Waktu" },
    {
      key: "items",
      header: "Item",
      render: (item: unknown) => {
        const tx = item as { items: { qty: number }[] };
        return <span>{tx.items.reduce((s, i) => s + i.qty, 0)}</span>;
      },
    },
    {
      key: "total",
      header: "Total",
      render: (item: unknown) => {
        const tx = item as Record<string, unknown>;
        return (
          <span className="font-medium">
            Rp{(tx.total as number).toLocaleString("id")}
          </span>
        );
      },
    },
  ];

  const stockColumns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Nama Barang" },
    {
      key: "price",
      header: "Harga",
      render: (item: unknown) => {
        const p = item as Record<string, unknown>;
        return <span>Rp{(p.price as number).toLocaleString("id")}</span>;
      },
    },
    {
      key: "stock",
      header: "Sisa Stok",
      render: (item: unknown) => {
        const p = item as Record<string, unknown>;
        const stock = p.stock as number;
        let bgColor = "bg-emerald-100 text-emerald-700";
        if (stock === 0) bgColor = "bg-red-100 text-red-700";
        else if (stock <= 5) bgColor = "bg-red-100 text-red-700";

        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${bgColor}`}>
            {stock === 0 ? "Habis" : stock}
          </span>
        );
      },
    },
  ];

  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  const handleRowClick = (item: unknown) => {
    setSelectedTx(item as Transaction);
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">
        Laporan Pendapatan & Stok Harian
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Total Pendapatan Hari Ini
          </p>
          <p className="text-2xl font-bold text-emerald-600">
            Rp{totalRevenue.toLocaleString("id")}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Total Transaksi
          </p>
          <p className="text-2xl font-bold text-slate-900">{totalTransactions}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Rata-rata Transaksi
          </p>
          <p className="text-2xl font-bold text-slate-900">
            Rp{avgTransaction.toLocaleString("id")}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Stok Menipis / Habis
          </p>
          <p className="text-2xl font-bold text-red-600">{lowStockCount} produk</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Riwayat Transaksi Hari Ini</h2>
        <Table columns={txColumns} data={todayTransactions} onRowClick={handleRowClick} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Status Stok Produk</h2>
        <Table columns={stockColumns} data={products} />
      </div>

      {/* Transaction Detail Modal - UC-005 AF-002 */}
      {selectedTx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setSelectedTx(null)}
        >
          <div
            className="w-full max-w-[500px] bg-white rounded-xl shadow-lg mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">
                Detail Transaksi {selectedTx.id}
              </h2>
              <button
                onClick={() => setSelectedTx(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-4">
              <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                <span>Tanggal: {new Date(selectedTx.date).toLocaleDateString("id-ID")}</span>
                <span>Waktu: {selectedTx.time}</span>
              </div>
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-4 py-2 text-left text-xs font-bold text-slate-700">Produk</th>
                      <th className="px-4 py-2 text-center text-xs font-bold text-slate-700">Qty</th>
                      <th className="px-4 py-2 text-right text-xs font-bold text-slate-700">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedTx.items.map((item, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                        <td className="px-4 py-2 text-slate-700">{item.productName}</td>
                        <td className="px-4 py-2 text-center text-slate-700">{item.qty}</td>
                        <td className="px-4 py-2 text-right font-medium text-slate-900">
                          Rp{item.subtotal.toLocaleString("id")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-100">
                      <td colSpan={2} className="px-4 py-2 text-sm font-bold text-slate-700">Total</td>
                      <td className="px-4 py-2 text-right text-sm font-bold text-emerald-600">
                        Rp{selectedTx.total.toLocaleString("id")}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="flex items-center justify-end px-6 py-4 border-t border-slate-200">
              <button
                onClick={() => setSelectedTx(null)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-slate-200 text-slate-800 hover:bg-slate-300 active:scale-[0.98] transition-all"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
