
import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiSave,
  FiX,
  FiRefreshCw,
  FiEye,
  FiEyeOff,
  FiLink,
  FiCalendar,
  FiCheckCircle,
  FiAlertCircle,
FiBell,} from "react-icons/fi";

interface Announcement {
  _id: string;
  message: string;
  href?: string;
  icon?: string;
  active: boolean;
  order: number;
  startAt?: string | null;
  endAt?: string | null;
  backgroundColor?: string;
  textColor?: string;
  createdAt?: string;
}

interface AnnouncementForm {
  message: string;
  href: string;
  icon: string;
  active: boolean;
  order: number;
  startAt: string;
  endAt: string;
  backgroundColor: string;
  textColor: string;
}

const emptyForm: AnnouncementForm = {
  message: "",
  href: "",
  icon: "✦",
  active: true,
  order: 0,
  startAt: "",
  endAt: "",
  backgroundColor: "#294536",
  textColor: "#FFFDF5",
};

const toDateInput = (value?: string | null) => {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().slice(0, 16);
};

export default function AnnouncementManagement() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [form, setForm] = useState<AnnouncementForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/announcements");
      setAnnouncements(
        Array.isArray(response.data?.data) ? response.data.data : []
      );
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to load announcements. Check your login and API configuration."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnnouncements();
  }, [loadAnnouncements]);

  const updateField = <K extends keyof AnnouncementForm>(
    field: K,
    value: AnnouncementForm[K]
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setFormOpen(true);
    setError("");
    setSuccess("");
  };

  const openEditForm = (item: Announcement) => {
    setEditingId(item._id);
    setForm({
      message: item.message || "",
      href: item.href || "",
      icon: item.icon || "✦",
      active: item.active,
      order: item.order ?? 0,
      startAt: toDateInput(item.startAt),
      endAt: toDateInput(item.endAt),
      backgroundColor: item.backgroundColor || "#294536",
      textColor: item.textColor || "#FFFDF5",
    });
    setFormOpen(true);
    setError("");
    setSuccess("");
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.message.trim()) {
      setError("Please enter an announcement message.");
      return;
    }

    if (
      form.startAt &&
      form.endAt &&
      new Date(form.startAt) > new Date(form.endAt)
    ) {
      setError("The end date must be after the start date.");
      return;
    }

    const payload = {
      message: form.message.trim(),
      href: form.href.trim(),
      icon: form.icon.trim() || "✦",
      active: form.active,
      order: Number(form.order) || 0,
      startAt: form.startAt
        ? new Date(form.startAt).toISOString()
        : null,
      endAt: form.endAt
        ? new Date(form.endAt).toISOString()
        : null,
      backgroundColor: form.backgroundColor,
      textColor: form.textColor,
    };

    setSaving(true);

    try {
      if (editingId) {
        await api.patch(`/announcements/${editingId}`, payload);
        setSuccess("Announcement updated successfully.");
      } else {
        await api.post("/announcements", payload);
        setSuccess("Announcement created successfully.");
      }

      closeForm();
      await loadAnnouncements();
      setSuccess(
        editingId
          ? "Announcement updated successfully."
          : "Announcement created successfully."
      );
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to save announcement. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (item: Announcement) => {
    setError("");
    setSuccess("");

    try {
      await api.patch(`/announcements/${item._id}`, {
        active: !item.active,
      });

      setAnnouncements((previous) =>
        previous.map((announcement) =>
          announcement._id === item._id
            ? { ...announcement, active: !item.active }
            : announcement
        )
      );

      setSuccess(
        item.active
          ? "Announcement deactivated."
          : "Announcement activated."
      );
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to change announcement status."
      );
    }
  };

  const deleteAnnouncement = async (item: Announcement) => {
    const confirmed = window.confirm(
      `Delete this announcement?\n\n"${item.message}"`
    );

    if (!confirmed) return;

    setDeletingId(item._id);
    setError("");
    setSuccess("");

    try {
      await api.delete(`/announcements/${item._id}`);

      setAnnouncements((previous) =>
        previous.filter((announcement) => announcement._id !== item._id)
      );

      setSuccess("Announcement deleted successfully.");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to delete announcement."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const activeCount = announcements.filter((item) => item.active).length;

  return (
    <div className="min-h-screen bg-[#f7f8fa] px-4 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <FiBell />
              Storefront settings
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Announcement Bar
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              Manage scrolling offers, important notices, campaign links,
              and scheduled announcements on your website.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadAnnouncements}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-900"
            >
              <FiPlus />
              Add announcement
            </button>
          </div>
        </div>

        {/* Feedback */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <FiAlertCircle className="mt-0.5 shrink-0" />
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              className="ml-auto"
              aria-label="Dismiss error"
            >
              <FiX />
            </button>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
          >
            <FiCheckCircle className="mt-0.5 shrink-0" />
            <span>{success}</span>
            <button
              type="button"
              onClick={() => setSuccess("")}
              className="ml-auto"
              aria-label="Dismiss message"
            >
              <FiX />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total announcements</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {announcements.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Marked active</p>
            <p className="mt-2 text-3xl font-bold text-emerald-700">
              {activeCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Inactive</p>
            <p className="mt-2 text-3xl font-bold text-slate-500">
              {announcements.length - activeCount}
            </p>
          </div>
        </div>

        {/* Form */}
        {formOpen && (
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="font-bold text-slate-900">
                  {editingId ? "Edit announcement" : "Create announcement"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Changes are saved to your backend.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close form"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Message */}
                <div className="lg:col-span-2">
                  <label
                    htmlFor="announcement-message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Announcement message *
                  </label>

                  <textarea
                    id="announcement-message"
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="e.g. Enjoy special prepaid offers on your next order!"
                    maxLength={300}
                    required
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {form.message.length}/300
                  </p>
                </div>

                {/* Link */}
                <div>
                  <label
                    htmlFor="announcement-href"
                    className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
                  >
                    <FiLink />
                    Destination link
                  </label>

                  <input
                    id="announcement-href"
                    type="text"
                    value={form.href}
                    onChange={(e) => updateField("href", e.target.value)}
                    placeholder="/offers or https://example.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />
                  <p className="mt-1 text-xs text-slate-400">
                    Leave empty if the message should not be clickable.
                  </p>
                </div>

                {/* Icon */}
                <div>
                  <label
                    htmlFor="announcement-icon"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Icon or symbol
                  </label>

                  <div className="flex gap-2">
                    <input
                      id="announcement-icon"
                      type="text"
                      value={form.icon}
                      onChange={(e) => updateField("icon", e.target.value)}
                      placeholder="✦"
                      maxLength={12}
                      className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                    />

                    {["✦", "🎉", "🔥", "🚚", "✨", "🎁"].map((symbol) => (
                      <button
                        key={symbol}
                        type="button"
                        onClick={() => updateField("icon", symbol)}
                        className={`rounded-lg border px-2 ${
                          form.icon === symbol
                            ? "border-emerald-700 bg-emerald-50"
                            : "border-slate-200 hover:bg-slate-50"
                        }`}
                        aria-label={`Choose ${symbol}`}
                      >
                        {symbol}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Order */}
                <div>
                  <label
                    htmlFor="announcement-order"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Display order
                  </label>

                  <input
                    id="announcement-order"
                    type="number"
                    value={form.order}
                    onChange={(e) =>
                      updateField("order", Number(e.target.value))
                    }
                    min={0}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />

                  <p className="mt-1 text-xs text-slate-400">
                    Lower numbers appear first.
                  </p>
                </div>

                {/* Active status */}
                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Announcement active
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Allow this message to appear on the website.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={form.active}
                    onClick={() => updateField("active", !form.active)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      form.active ? "bg-emerald-700" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        form.active ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Schedule */}
                <div>
                  <label
                    htmlFor="announcement-start"
                    className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
                  >
                    <FiCalendar />
                    Start date and time
                  </label>

                  <input
                    id="announcement-start"
                    type="datetime-local"
                    value={form.startAt}
                    onChange={(e) => updateField("startAt", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />

                  <p className="mt-1 text-xs text-slate-400">
                    Leave blank to start immediately.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="announcement-end"
                    className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
                  >
                    <FiCalendar />
                    End date and time
                  </label>

                  <input
                    id="announcement-end"
                    type="datetime-local"
                    value={form.endAt}
                    onChange={(e) => updateField("endAt", e.target.value)}
                    min={form.startAt || undefined}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />

                  <p className="mt-1 text-xs text-slate-400">
                    Leave blank to show indefinitely while active.
                  </p>
                </div>

                {/* Colors */}
                <div>
                  <label
                    htmlFor="announcement-background"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Background color
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-2">
                    <input
                      id="announcement-background"
                      type="color"
                      value={form.backgroundColor}
                      onChange={(e) =>
                        updateField("backgroundColor", e.target.value)
                      }
                      className="h-10 w-12 cursor-pointer rounded border-0 bg-transparent"
                    />

                    <input
                      value={form.backgroundColor}
                      onChange={(e) =>
                        updateField("backgroundColor", e.target.value)
                      }
                      maxLength={7}
                      pattern="^#[0-9A-Fa-f]{6}$"
                      aria-label="Background color hex value"
                      className="min-w-0 flex-1 border-0 text-sm uppercase outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="announcement-text-color"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Text color
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-2">
                    <input
                      id="announcement-text-color"
                      type="color"
                      value={form.textColor}
                      onChange={(e) =>
                        updateField("textColor", e.target.value)
                      }
                      className="h-10 w-12 cursor-pointer rounded border-0 bg-transparent"
                    />

                    <input
                      value={form.textColor}
                      onChange={(e) =>
                        updateField("textColor", e.target.value)
                      }
                      maxLength={7}
                      pattern="^#[0-9A-Fa-f]{6}$"
                      aria-label="Text color hex value"
                      className="min-w-0 flex-1 border-0 text-sm uppercase outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div>
                <p className="mb-3 text-sm font-semibold text-slate-700">
                  Live preview
                </p>

                <div
                  className="flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-center text-sm font-semibold"
                  style={{
                    backgroundColor: form.backgroundColor,
                    color: form.textColor,
                  }}
                >
                  <span>{form.icon || "✦"}</span>
                  <span className="break-words">
                    {form.message || "Your announcement will appear here"}
                  </span>
                  {form.href && <FiLink className="shrink-0" />}
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Preview colors and text here before publishing. The live
                  storefront will display announcements using its scrolling
                  bar component.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FiSave />
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save changes"
                      : "Create announcement"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Announcement list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-bold text-slate-900">
                All announcements
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Manage the messages available for your storefront.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {announcements.length} total
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-sm text-slate-500">
              <FiRefreshCw className="animate-spin" />
              Loading announcements...
            </div>
          ) : announcements.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                <FiBell size={24} />
              </div>
              <h3 className="mt-4 font-bold text-slate-900">
                No announcements yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Create your first announcement to display offers or updates.
              </p>
              <button
                type="button"
                onClick={openCreateForm}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
              >
                <FiPlus />
                Add first announcement
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {announcements.map((item) => (
                <div key={item._id} className="p-5 sm:px-6">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                    <div className="min-w-0 flex-1">
                      <div
                        className="flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold"
                        style={{
                          backgroundColor: item.backgroundColor || "#294536",
                          color: item.textColor || "#FFFDF5",
                        }}
                      >
                        <span className="shrink-0">
                          {item.icon || "✦"}
                        </span>
                        <span className="break-words">{item.message}</span>
                        {item.href && (
                          <FiLink className="ml-auto shrink-0" />
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            item.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.active ? "bg-emerald-600" : "bg-slate-400"
                            }`}
                          />
                          {item.active ? "Active" : "Inactive"}
                        </span>

                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                          Order: {item.order ?? 0}
                        </span>

                        {item.href && (
                          <span className="max-w-full truncate rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-700">
                            {item.href}
                          </span>
                        )}
                      </div>

                      {(item.startAt || item.endAt) && (
                        <p className="mt-2 text-xs text-slate-500">
                          {item.startAt
                            ? `Starts: ${new Date(item.startAt).toLocaleString()}`
                            : "Starts immediately"}
                          {" · "}
                          {item.endAt
                            ? `Ends: ${new Date(item.endAt).toLocaleString()}`
                            : "No end date"}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 xl:shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleActive(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"
                      >
                        {item.active ? <FiEyeOff /> : <FiEye />}
                        {item.active ? "Deactivate" : "Activate"}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditForm(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"
                      >
                        <FiEdit2 />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteAnnouncement(item)}
                        disabled={deletingId === item._id}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <FiTrash2 />
                        {deletingId === item._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
