"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Table from "@/components/Table";

export default function StokPage() {
  const { products, addProduct } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formStock, setFormStock] = useState("");
  const [formError, setFormError] = useState("");

  const filtered = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = () => {
    setFormName("");
    setFormCategory("");
    setFormPrice("");
    setFormStock("");
    setFormError("");
    setModalOpen(true);
  };

  const handleSubmit = () => {
    const name = formName.trim();
    const category = formCategory.trim();
    const price = parseInt(formPrice, 10);
    const stock = parseInt(formStock, 10);

    if (!name) {
      setFormError("Nama barang wajib diisi");
      return;
    }
    if (!category) {
      setFormError("Kategori wajib diisi");
      return;
    }
    if (isNaN(price) || price < 0) {
      setFormError("Harga jual harus berupa angka dan tidak boleh negatif");
      return;
    }
    if (isNaN(stock) || stock < 0) {
      setFormError("Kuantitas stok harus berupa angka dan tidak boleh negatif");
      return;
    }

    const error = addProduct(name, category, price, stock);
    if (error) {
      setFormError(error);
      return;
    }

    setModalOpen(false);
  };

  const columns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Nama Barang" },
    { key: "category", header: "Kategori" },
    {
      key: "price",
      header: "Harga Jual",
      render: (item: unknown) => {
        const p = item as Record<string, unknown>;
        return <span>Rp{(p.price as number).toLocaleString("id")}</span>;
      },
    },
    {
      key: "stock",
      header: "Stok",
      render: (item: unknown) => {
        const p = item as Record<string, unknown>;
        const stock = p.stock as number;
        return (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
              stock === 0
                ? "bg-red-100 text-red-700"
                : stock <= 5
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {stock === 0 ? "Habis" : stock}
          </span>
        );
      },
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-xl font-bold text-slate-900">Kelola Stok & Katalog</h1>
        <Button onClick={openModal}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Tambah Barang
        </Button>
      </div>

      <div className="mb-4 relative max-w-xs">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Cari barang..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
        />
      </div>

      <Table columns={columns} data={filtered} />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Produk Baru"
        onConfirm={handleSubmit}
        confirmText="Simpan"
      >
        <div className="space-y-4">
          {formError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{formError}</p>
            </div>
          )}
          <Input
            label="Nama Barang"
            placeholder="Masukkan nama barang"
            required
            value={formName}
            onChange={(e) => { setFormName(e.target.value); setFormError(""); }}
          />
          <Input
            label="Kategori"
            placeholder="Masukkan kategori (contoh: Minuman, Makanan)"
            required
            value={formCategory}
            onChange={(e) => { setFormCategory(e.target.value); setFormError(""); }}
          />
          <Input
            label="Harga Jual"
            type="number"
            placeholder="0"
            required
            min={0}
            value={formPrice}
            onChange={(e) => { setFormPrice(e.target.value); setFormError(""); }}
          />
          <Input
            label="Kuantitas Stok Awal"
            type="number"
            placeholder="0"
            required
            min={0}
            value={formStock}
            onChange={(e) => { setFormStock(e.target.value); setFormError(""); }}
          />
        </div>
      </Modal>
    </div>
  );
}
