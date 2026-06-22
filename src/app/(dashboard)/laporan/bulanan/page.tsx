"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/contexts/AppContext";
import Table from "@/components/Table";

const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

function getAvailableYears(transactions: { date: string }[]): number[] {
  const years = new Set<number>();
  years.add(new Date().getFullYear());
  transactions.forEach((tx) => {
    years.add(new Date(tx.date).getFullYear());
  });
  return Array.from(years).sort((a, b) => b - a);
}

export default function LaporanBulananPage() {
  const { transactions } = useApp();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const monthlyData = useMemo(() => {
    const grouped: Record<string, { total: number; count: number; itemsSold: number }> = {};
    transactions.forEach((tx) => {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!grouped[key]) grouped[key] = { total: 0, count: 0, itemsSold: 0 };
      grouped[key].total += tx.total;
      grouped[key].count += 1;
      grouped[key].itemsSold += tx.items.reduce((s, i) => s + i.qty, 0);
    });
    return grouped;
  }, [transactions]);

  const filterKey = `${selectedYear}-${selectedMonth}`;
  const currentData = monthlyData[filterKey] || { total: 0, count: 0, itemsSold: 0 };
  const availableYears = getAvailableYears(transactions);

  const columns = [
    { key: "date", header: "Tanggal" },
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

  const filteredTransactions = transactions.filter((tx) => {
    const d = new Date(tx.date);
    return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
  });

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">
        Laporan Pendapatan & Stok Bulanan
      </h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Bulan</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
          >
            {MONTH_NAMES.map((name, i) => (
              <option key={i} value={i}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tahun</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
          >
            {availableYears.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Total Pendapatan
          </p>
          <p className="text-2xl font-bold text-emerald-600">
            Rp{currentData.total.toLocaleString("id")}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Total Transaksi
          </p>
          <p className="text-2xl font-bold text-slate-900">{currentData.count}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
            Total Item Terjual
          </p>
          <p className="text-2xl font-bold text-slate-900">{currentData.itemsSold}</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-slate-900 mb-3">
        Detail Transaksi - {MONTH_NAMES[selectedMonth]} {selectedYear}
      </h2>
      <Table columns={columns} data={filteredTransactions} />
    </div>
  );
}
