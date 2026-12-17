'use client';

import { useState, useEffect } from 'react';
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
} from 'lucide-react';
import { equipment as defaultEquipment, equipmentCategories, formatKina } from '@/lib/data/equipment';
import { getEquipmentList, setEquipmentList, type StoredEquipment } from '@/lib/admin/store';
import { ImageUpload } from '@/components/admin/ImageUpload';

const emptyItem: StoredEquipment = {
  id: '',
  name: '',
  make: '',
  category: 'Trucks & Utes',
  price: null,
  condition: 'Used',
  description: '',
  imageUrl: '',
  dateAdded: '',
};

export default function EquipmentPage() {
  const [items, setItems] = useState<StoredEquipment[]>([]);
  const [editing, setEditing] = useState<StoredEquipment | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    const stored = getEquipmentList();
    if (stored) {
      setItems(stored);
    } else {
      const mapped = defaultEquipment.map((e) => ({
        ...e,
        description: '',
        imageUrl: '',
        dateAdded: '',
      }));
      setItems(mapped);
    }
  }, []);

  const save = (list: StoredEquipment[]) => {
    setItems(list);
    setEquipmentList(list);
  };

  const handleAdd = () => {
    setEditing({
      ...emptyItem,
      id: `eq-${Date.now()}`,
      dateAdded: new Date().toISOString().split('T')[0],
    });
    setIsNew(true);
  };

  const handleEdit = (item: StoredEquipment) => {
    setEditing({ ...item });
    setIsNew(false);
  };

  const handleSave = () => {
    if (!editing) return;
    if (isNew) {
      save([editing, ...items]);
    } else {
      save(items.map((it) => (it.id === editing.id ? editing : it)));
    }
    setEditing(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    save(items.filter((it) => it.id !== id));
    setDeleteConfirm(null);
  };

  const categories = equipmentCategories.filter((c) => c !== 'All');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-xl font-bold text-slate-900 sm:text-2xl">
            <Package className="h-6 w-6 text-blue-600 sm:h-7 sm:w-7" />
            Equipment Store
          </h1>
          <p className="mt-1 text-sm text-slate-500">Manage equipment for sale listings</p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Equipment
        </button>
      </div>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-3 pt-4 sm:p-4 sm:pt-20">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {isNew ? 'Add New Equipment' : 'Edit Equipment'}
              </h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-slate-700">Equipment Name</label>
                <input
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="e.g. Komatsu PC350-8MO"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Make</label>
                <input
                  value={editing.make}
                  onChange={(e) => setEditing({ ...editing, make: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="e.g. Komatsu"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Price (Kina)</label>
                <input
                  type="number"
                  value={editing.price ?? ''}
                  onChange={(e) => setEditing({ ...editing, price: e.target.value ? Number(e.target.value) : null })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Leave empty for POA"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Condition</label>
                <select
                  value={editing.condition}
                  onChange={(e) => setEditing({ ...editing, condition: e.target.value as 'Used' | 'New' })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="Used">Used</option>
                  <option value="New">New</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <ImageUpload
                  label="Equipment Image"
                  value={editing.imageUrl || ''}
                  onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                  placeholder="/images/equipment/my-photo.webp or paste URL"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                <textarea
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Detailed description of the equipment..."
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleSave}
                disabled={!editing.name}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {isNew ? 'Add Equipment' : 'Save Changes'}
              </button>
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-5 py-3 text-left font-medium text-slate-500">Equipment</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Category</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Make</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Price</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Condition</th>
                <th className="px-5 py-3 text-right font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {item.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.imageUrl} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                          <Package className="h-5 w-5" />
                        </div>
                      )}
                      <span className="font-medium text-slate-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{item.category}</td>
                  <td className="px-5 py-3 text-slate-600">{item.make}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{formatKina(item.price)}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.condition === 'New'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {item.condition}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button
                        onClick={() => handleEdit(item)}
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      {deleteConfirm === item.id ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="rounded-lg px-3 py-1 text-xs text-slate-500 hover:bg-slate-100"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(item.id)}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
          {items.length} item{items.length !== 1 ? 's' : ''} listed
        </div>
      </div>

      {/* Mobile card list */}
      <div className="space-y-3 md:hidden">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-3">
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.imageUrl} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                  <Package className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.make}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-slate-900">{formatKina(item.price)}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      item.condition === 'New'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {item.condition}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
              <button
                onClick={() => handleEdit(item)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              {deleteConfirm === item.id ? (
                <>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 hover:bg-slate-50"
                  >
                    No
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setDeleteConfirm(item.id)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              )}
            </div>
          </div>
        ))}
        <p className="text-center text-sm text-slate-500">
          {items.length} item{items.length !== 1 ? 's' : ''} listed
        </p>
      </div>
    </div>
  );
}
