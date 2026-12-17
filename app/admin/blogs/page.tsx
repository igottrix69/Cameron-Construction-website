'use client';

import { useState, useEffect } from 'react';
import {
  Newspaper,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
} from 'lucide-react';
import { blogs as defaultBlogs, formatDate } from '@/lib/data/blogs';
import { getBlogList, setBlogList, type StoredBlog } from '@/lib/admin/store';
import { ImageUpload } from '@/components/admin/ImageUpload';

const emptyBlog: StoredBlog = {
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  author: 'Cameron Construction',
  date: new Date().toISOString().split('T')[0],
  readTime: 5,
  category: '',
  tone: 'navy',
  imageUrl: '',
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<StoredBlog[]>([]);
  const [editing, setEditing] = useState<StoredBlog | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    const stored = getBlogList();
    if (stored) {
      setBlogs(stored);
    } else {
      const mapped: StoredBlog[] = defaultBlogs.map((b) => ({
        ...b,
        content: '',
        imageUrl: '',
      }));
      setBlogs(mapped);
    }
  }, []);

  const save = (list: StoredBlog[]) => {
    setBlogs(list);
    setBlogList(list);
  };

  const handleAdd = () => {
    setEditing({ ...emptyBlog });
    setIsNew(true);
  };

  const handleEdit = (blog: StoredBlog) => {
    setEditing({ ...blog });
    setIsNew(false);
  };

  const handleSave = () => {
    if (!editing) return;
    const toSave = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
    };
    if (isNew) {
      save([toSave, ...blogs]);
    } else {
      save(blogs.map((b) => (b.slug === editing.slug ? toSave : b)));
    }
    setEditing(null);
    setIsNew(false);
  };

  const handleDelete = (slug: string) => {
    save(blogs.filter((b) => b.slug !== slug));
    setDeleteConfirm(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-xl font-bold text-slate-900 sm:text-2xl">
            <Newspaper className="h-6 w-6 text-blue-600 sm:h-7 sm:w-7" />
            Blog Posts
          </h1>
          <p className="mt-1 text-sm text-slate-500">Create, edit and manage blog content</p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          New Post
        </button>
      </div>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-3 pt-4 sm:p-4 sm:pt-12">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {isNew ? 'Create New Post' : 'Edit Post'}
              </h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
                <input
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: isNew ? slugify(e.target.value) : editing.slug,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Blog post title"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                <input
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="e.g. Concrete, Company, Operations"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Author</label>
                <input
                  value={editing.author}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Date</label>
                <input
                  type="date"
                  value={editing.date}
                  onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Read Time (minutes)</label>
                <input
                  type="number"
                  value={editing.readTime}
                  onChange={(e) => setEditing({ ...editing, readTime: Number(e.target.value) })}
                  min={1}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Theme Colour</label>
                <select
                  value={editing.tone}
                  onChange={(e) => setEditing({ ...editing, tone: e.target.value as StoredBlog['tone'] })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="navy">Navy</option>
                  <option value="sky">Sky</option>
                  <option value="orange">Orange</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">&nbsp;</label>
              </div>
              <div className="sm:col-span-2">
                <ImageUpload
                  label="Blog Image"
                  value={editing.imageUrl || ''}
                  onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                  placeholder="/images/blog/my-photo.webp or paste URL"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-slate-700">Excerpt</label>
                <textarea
                  value={editing.excerpt}
                  onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                  rows={2}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Short summary shown on the blog listing page"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-slate-700">Full Content</label>
                <textarea
                  value={editing.content}
                  onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                  rows={10}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Full blog post content. Use line breaks to separate paragraphs."
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleSave}
                disabled={!editing.title}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {isNew ? 'Publish Post' : 'Save Changes'}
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

      {/* Blog list */}
      <div className="space-y-3">
        {blogs.map((blog) => (
          <div
            key={blog.slug}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-slate-300 sm:flex-row sm:items-center sm:gap-4"
          >
            {blog.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={blog.imageUrl} alt="" className="h-32 w-full shrink-0 rounded-lg object-cover sm:h-16 sm:w-24" />
            ) : (
              <div className="hidden h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400 sm:flex">
                <Newspaper className="h-6 w-6" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900">{blog.title}</h3>
              <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">{blog.category}</span>
                <span>{formatDate(blog.date)}</span>
                <span>{blog.readTime} min read</span>
              </div>
            </div>
            <div className="flex shrink-0 gap-2 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
              <button
                onClick={() => handleEdit(blog)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600 sm:flex-none sm:border-0 sm:p-2"
              >
                <Pencil className="h-4 w-4" />
                <span className="sm:hidden">Edit</span>
              </button>
              {deleteConfirm === blog.slug ? (
                <div className="flex flex-1 items-center gap-1 sm:flex-none">
                  <button
                    onClick={() => handleDelete(blog.slug)}
                    className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700 sm:py-1"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="rounded-lg px-2 py-2 text-xs text-slate-500 hover:bg-slate-100 sm:py-1"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirm(blog.slug)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 sm:flex-none sm:border-0 sm:p-2 sm:text-slate-400 sm:hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sm:hidden">Delete</span>
                </button>
              )}
            </div>
          </div>
        ))}
        {blogs.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
            No blog posts yet. Click &ldquo;New Post&rdquo; to create one.
          </div>
        )}
      </div>
    </div>
  );
}
