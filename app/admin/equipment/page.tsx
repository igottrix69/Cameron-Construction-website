'use client';

import { useState, useEffect } from 'react';
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  ImageIcon,
} from 'lucide-react';
import { equipment as defaultEquipment, equipmentCategories, formatKina } from '@/lib/data/equipment';
import { getEquipmentList, setEquipmentList, type StoredEquipment } from '@/lib/admin/store';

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
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
            <Package className="h-7 w-7 text-blue-600" />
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
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 pt-20">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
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
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <ImageIcon className="h-4 w-4" /> Image URL
                  </span>
                </label>
                <input
                  value={editing.imageUrl || ''}
                  onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="/images/equipment/my-photo.webp or paste URL"
                />
                {editing.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={editing.imageUrl} alt="Preview" className="mt-2 h-32 rounded-lg object-cover" />
                )}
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

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleSave}
                disabled={!editing.name}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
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

      {/* Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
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
    </div>
  );
}
