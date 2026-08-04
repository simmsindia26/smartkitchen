import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface BlogCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  isActive: boolean;
  image: {
    url: string;
    public_id: string;
  };
  createdAt: string;
}

const BlogCategories = () => {
  const [categories, setCategories] = useState<BlogCategory[]>([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [editing, setEditing] =
    useState<BlogCategory | null>(null);

  const [name, setName] = useState("");

  const [description, setDescription] =
    useState("");

  const [seoTitle, setSeoTitle] =
    useState("");

  const [seoDescription, setSeoDescription] =
    useState("");

  const [isActive, setIsActive] =
    useState(true);

  const [image, setImage] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await api.get(
        "/blog-categories"
      );

      setCategories(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load blog categories."
      );
    }
  };

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);

    setPreview("");
  };

  const resetForm = () => {
    setEditing(null);

    setName("");

    setDescription("");

    setSeoTitle("");

    setSeoDescription("");

    setIsActive(true);

    setImage(null);

    setPreview("");

    setShowModal(false);
  };

  const saveCategory = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);

      formData.append(
        "description",
        description
      );

      formData.append(
        "seoTitle",
        seoTitle
      );

      formData.append(
        "seoDescription",
        seoDescription
      );

      formData.append(
        "isActive",
        String(isActive)
      );

      if (image) {
        formData.append("image", image);
      }

      if (editing) {
        await api.put(
          `/blog-categories/${editing._id}`,
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        toast.success(
          "Category updated successfully."
        );
      } else {
        await api.post(
          "/blog-categories",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        toast.success(
          "Category created successfully."
        );
      }

      resetForm();

      loadCategories();
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message ||
          "Operation failed."
      );
    }
  };

  const editCategory = (
    category: BlogCategory
  ) => {
    setEditing(category);

    setName(category.name);

    setDescription(
      category.description
    );

    setSeoTitle(category.seoTitle);

    setSeoDescription(
      category.seoDescription
    );

    setIsActive(category.isActive);

    setPreview(
      category.image?.url || ""
    );

    setShowModal(true);
  };

  const deleteCategory = async (
    id: string
  ) => {
    if (
      !window.confirm(
        "Delete this category?"
      )
    )
      return;

    try {
      await api.delete(
        `/blog-categories/${id}`
      );

      toast.success(
        "Category deleted successfully."
      );

      loadCategories();
    } catch {
      toast.error(
        "Unable to delete category."
      );
    }
  };

  const filtered = categories.filter(
    (item) =>
      item.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <div className="space-y-8">
            <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Blog Categories
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your blog categories.
          </p>

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700"
        >
          <Plus size={18} />

          Add Category

        </button>

      </div>

      {/* Search */}

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          placeholder="Search Category..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Image
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Slug
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map((category) => (

              <tr
                key={category._id}
                className="border-t"
              >

                <td className="p-4">

                  <img
                    src={
                      category.image?.url ||
                      "https://placehold.co/60x60"
                    }
                    className="h-14 w-14 rounded-xl object-cover"
                  />

                </td>

                <td className="p-4 font-semibold">
                  {category.name}
                </td>

                <td className="p-4 text-slate-500">
                  {category.slug}
                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      category.isActive
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {category.isActive
                      ? "ACTIVE"
                      : "INACTIVE"}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() =>
                        editCategory(category)
                      }
                    >
                      <Pencil
                        size={18}
                        className="text-blue-600"
                      />
                    </button>

                    <button
                      onClick={() =>
                        deleteCategory(category._id)
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-600"
                      />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {!filtered.length && (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center text-slate-500"
                >
                  No Blog Categories Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8">

            <h2 className="mb-8 text-3xl font-bold">

              {editing
                ? "Edit Blog Category"
                : "Add Blog Category"}

            </h2>

            <div className="space-y-6">
                            <div>

                <label className="mb-2 block font-medium">
                  Category Name
                </label>

                <input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  className="w-full rounded-xl border p-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Category Image
                </label>

                {!preview ? (

                  <label className="flex h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500">

                    <Upload size={40} />

                    <p className="mt-3">
                      Click to Upload Image
                    </p>

                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={imageChange}
                    />

                  </label>

                ) : (

                  <div className="relative w-fit">

                    <img
                      src={preview}
                      className="h-48 rounded-2xl object-cover"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute right-3 top-3 rounded-full bg-red-500 p-2 text-white"
                    >
                      <X size={16} />
                    </button>

                  </div>

                )}

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  SEO Title
                </label>

                <input
                  value={seoTitle}
                  onChange={(e) =>
                    setSeoTitle(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  SEO Description
                </label>

                <textarea
                  rows={4}
                  value={seoDescription}
                  onChange={(e) =>
                    setSeoDescription(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border p-4"
                />

              </div>

              <div>

                <label className="flex items-center gap-3">

                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) =>
                      setIsActive(
                        e.target.checked
                      )
                    }
                  />

                  Active Category

                </label>

              </div>

            </div>

            <div className="mt-8 flex justify-end gap-4">

              <button
                onClick={resetForm}
                className="rounded-xl border px-6 py-3"
              >
                Cancel
              </button>

              <button
                onClick={saveCategory}
                className="rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
              >
                {editing
                  ? "Update Category"
                  : "Create Category"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default BlogCategories;