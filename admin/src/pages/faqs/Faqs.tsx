import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface FAQ {
  _id: string;
  question: string;
  answer: string;
  category: string;
  status: string;
  order: number;
}

const Faqs = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [editing, setEditing] =
    useState<FAQ | null>(null);

  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [status, setStatus] =
    useState("ACTIVE");

  const [order, setOrder] =
    useState(0);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    try {
      const res = await api.get("/faqs");

      setFaqs(res.data.data || []);
    } catch {
      toast.error("Unable to load FAQs.");
    }
  };

  const resetForm = () => {
    setEditing(null);

    setQuestion("");

    setAnswer("");

    setCategory("");

    setStatus("ACTIVE");

    setOrder(0);

    setShowModal(false);
  };

  const saveFaq = async () => {
    try {
      const payload = {
        question,
        answer,
        category,
        status,
        order,
      };

      if (editing) {
        await api.put(
          `/faqs/${editing._id}`,
          payload
        );

        toast.success("FAQ updated.");
      } else {
        await api.post(
          "/faqs",
          payload
        );

        toast.success("FAQ created.");
      }

      resetForm();

      loadFaqs();
    } catch {
      toast.error("Operation failed.");
    }
  };

  const editFaq = (faq: FAQ) => {
    setEditing(faq);

    setQuestion(faq.question);

    setAnswer(faq.answer);

    setCategory(faq.category);

    setStatus(faq.status);

    setOrder(faq.order);

    setShowModal(true);
  };

  const deleteFaq = async (
    id: string
  ) => {
    if (!window.confirm("Delete FAQ?"))
      return;

    try {
      await api.delete(`/faqs/${id}`);

      toast.success("FAQ deleted.");

      loadFaqs();
    } catch {
      toast.error("Unable to delete FAQ.");
    }
  };

  const filtered = faqs.filter(
    (faq) =>
      faq.question
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            FAQs
          </h1>

          <p className="mt-2 text-slate-500">
            Manage Frequently Asked Questions.
          </p>

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white"
        >
          <Plus size={18} />
          Add FAQ
        </button>

      </div>

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search FAQ..."
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Question
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-center">
                Order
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
                        {filtered.map((faq) => (

              <tr
                key={faq._id}
                className="border-t"
              >

                <td className="max-w-md p-4">

                  <div className="font-medium">
                    {faq.question}
                  </div>

                  <div className="mt-1 line-clamp-2 text-sm text-slate-500">
                    {faq.answer}
                  </div>

                </td>

                <td className="p-4">
                  {faq.category || "-"}
                </td>

                <td className="p-4 text-center">
                  {faq.order}
                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      faq.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {faq.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() =>
                        editFaq(faq)
                      }
                    >
                      <Pencil
                        size={18}
                        className="text-blue-600"
                      />
                    </button>

                    <button
                      onClick={() =>
                        deleteFaq(faq._id)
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
                  No FAQs Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-xl">

            <h2 className="mb-6 text-2xl font-semibold">

              {editing
                ? "Edit FAQ"
                : "Add FAQ"}

            </h2>

            <div className="space-y-6">

              <div>

                <label className="mb-2 block font-medium">
                  Question
                </label>

                <input
                  value={question}
                  onChange={(e) =>
                    setQuestion(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Answer
                </label>

                <textarea
                  rows={6}
                  value={answer}
                  onChange={(e) =>
                    setAnswer(e.target.value)
                  }
                  className="w-full rounded-xl border p-4"
                />

              </div>

              <div className="grid gap-6 md:grid-cols-3">

                <div>

                  <label className="mb-2 block font-medium">
                    Category
                  </label>

                  <input
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value)
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  />

                </div>

                <div>

                  <label className="mb-2 block font-medium">
                    Display Order
                  </label>

                  <input
                    type="number"
                    value={order}
                    onChange={(e) =>
                      setOrder(Number(e.target.value))
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  />

                </div>

                <div>

                  <label className="mb-2 block font-medium">
                    Status
                  </label>

                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value)
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  >
                    <option value="ACTIVE">
                      ACTIVE
                    </option>

                    <option value="INACTIVE">
                      INACTIVE
                    </option>

                  </select>

                </div>

              </div>

            </div>

            <div className="mt-8 flex justify-end gap-4">

              <button
                onClick={resetForm}
                className="rounded-xl border border-slate-300 px-6 py-3 hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={saveFaq}
                className="rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
              >
                {editing
                  ? "Update FAQ"
                  : "Create FAQ"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Faqs;