import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  BadgePercent,
  Check,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  TicketPercent,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import api from "../services/api";

type CouponCategory = "DISCOUNT" | "OFFER";
type DiscountType = "PERCENTAGE" | "FIXED";
type AppliesTo = "ALL_PRODUCTS" | "SELECTED_PRODUCTS";

interface ProductOption {
  _id: string;
  name: string;
  price?: number;
  discountPrice?: number;
}

interface Coupon {
  _id: string;
  code: string;
  title: string;
  description?: string;
  category: CouponCategory;
  discountType: DiscountType;
  value: number;
  maxDiscount?: number;
  minOrderAmount?: number;
  startDate?: string | null;
  endDate?: string | null;
  usageLimit?: number;
  usageCount?: number;
  perUserLimit?: number;
  appliesTo: AppliesTo;
  applicableProducts?: Array<string | { _id?: string; name?: string }>;
  isActive: boolean;
}

interface CouponFormState {
  code: string;
  title: string;
  description: string;
  category: CouponCategory;
  discountType: DiscountType;
  value: string;
  maxDiscount: string;
  minOrderAmount: string;
  startDate: string;
  endDate: string;
  usageLimit: string;
  perUserLimit: string;
  appliesTo: AppliesTo;
  applicableProducts: string[];
  isActive: boolean;
}

const emptyForm: CouponFormState = {
  code: "",
  title: "",
  description: "",
  category: "DISCOUNT",
  discountType: "PERCENTAGE",
  value: "10",
  maxDiscount: "0",
  minOrderAmount: "0",
  startDate: "",
  endDate: "",
  usageLimit: "0",
  perUserLimit: "1",
  appliesTo: "ALL_PRODUCTS",
  applicableProducts: [],
  isActive: true,
};

const money = (value: number) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const idOf = (value: string | { _id?: string } | undefined) =>
  typeof value === "string" ? value : value?._id || "";

const unwrapArray = (payload: any): any[] => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.products)) return payload.products;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.products)) return payload.data.products;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  return [];
};

const dateForInput = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
};

const CouponManagement = () => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [form, setForm] = useState<CouponFormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [couponSearch, setCouponSearch] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const [couponResponse, productResponse] = await Promise.all([
        api.get("/coupons"),
        api.get("/products", { params: { limit: 1000 } }),
      ]);
      const couponData = couponResponse.data?.data;
      setCoupons(Array.isArray(couponData) ? couponData : couponData?.coupons || []);
      const productData = unwrapArray(productResponse.data?.data ?? productResponse.data);
      setProducts(
        productData
          .filter((product: any) => product?._id && product?.name)
          .map((product: any) => ({
            _id: String(product._id),
            name: String(product.name),
            price: Number(product.price || 0),
            discountPrice: Number(product.discountPrice || 0),
          }))
      );
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to load coupons or products. Check admin access and API routes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const visibleCoupons = useMemo(() => {
    const term = couponSearch.trim().toLowerCase();
    if (!term) return coupons;
    return coupons.filter((coupon) =>
      [coupon.code, coupon.title, coupon.category]
        .some((value) => String(value || "").toLowerCase().includes(term))
    );
  }, [coupons, couponSearch]);

  const visibleProducts = useMemo(() => {
    const term = productSearch.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      `${product.name} ${product._id}`.toLowerCase().includes(term)
    );
  }, [products, productSearch]);

  const setField = <K extends keyof CouponFormState,>(
    key: K,
    value: CouponFormState[K]
  ) => setForm((current) => ({ ...current, [key]: value }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setProductSearch("");
  };

  const editCoupon = (coupon: Coupon) => {
    setEditingId(coupon._id);
    setForm({
      code: coupon.code || "",
      title: coupon.title || "",
      description: coupon.description || "",
      category: coupon.category || "DISCOUNT",
      discountType: coupon.discountType || "PERCENTAGE",
      value: String(coupon.value ?? 10),
      maxDiscount: String(coupon.maxDiscount ?? 0),
      minOrderAmount: String(coupon.minOrderAmount ?? 0),
      startDate: dateForInput(coupon.startDate),
      endDate: dateForInput(coupon.endDate),
      usageLimit: String(coupon.usageLimit ?? 0),
      perUserLimit: String(coupon.perUserLimit ?? 1),
      appliesTo: coupon.appliesTo || (coupon.applicableProducts?.length ? "SELECTED_PRODUCTS" : "ALL_PRODUCTS"),
      applicableProducts: (coupon.applicableProducts || []).map((product) => idOf(product)).filter(Boolean),
      isActive: Boolean(coupon.isActive),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.appliesTo === "SELECTED_PRODUCTS" && form.applicableProducts.length === 0) {
      toast.error("Select at least one product for a product-specific coupon.");
      return;
    }
    if (Number(form.value) <= 0) {
      toast.error("Discount value must be greater than zero.");
      return;
    }
    if (form.discountType === "PERCENTAGE" && Number(form.value) > 100) {
      toast.error("Percentage discount cannot exceed 100%.");
      return;
    }
    if (form.startDate && form.endDate && new Date(form.endDate) < new Date(form.startDate)) {
      toast.error("End date must be after the start date.");
      return;
    }

    const payload = {
      code: form.code.trim().toUpperCase(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      discountType: form.discountType,
      value: Number(form.value),
      maxDiscount: Number(form.maxDiscount || 0),
      minOrderAmount: Number(form.minOrderAmount || 0),
      startDate: form.startDate ? new Date(form.startDate).toISOString() : null,
      endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
      usageLimit: Number(form.usageLimit || 0),
      perUserLimit: Number(form.perUserLimit || 1),
      appliesTo: form.appliesTo,
      applicableProducts: form.appliesTo === "ALL_PRODUCTS" ? [] : form.applicableProducts,
      isActive: form.isActive,
    };

    try {
      setSaving(true);
      if (editingId) {
        await api.patch(`/coupons/${editingId}`, payload);
        toast.success("Coupon updated successfully.");
      } else {
        await api.post("/coupons", payload);
        toast.success("Coupon created successfully.");
      }
      resetForm();
      await loadData();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to save coupon."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleCoupon = async (coupon: Coupon) => {
    try {
      await api.patch(`/coupons/${coupon._id}`, { isActive: !coupon.isActive });
      toast.success(coupon.isActive ? "Coupon deactivated." : "Coupon activated.");
      await loadData();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Unable to update coupon status.");
    }
  };

  const deleteCoupon = async (coupon: Coupon) => {
    if (!window.confirm(`Delete coupon ${coupon.code}? This cannot be undone.`)) return;
    try {
      await api.delete(`/coupons/${coupon._id}`);
      toast.success("Coupon deleted.");
      if (editingId === coupon._id) resetForm();
      await loadData();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Unable to delete coupon.");
    }
  };

  const selectedProductNames = (coupon: Coupon) => {
    if (coupon.appliesTo !== "SELECTED_PRODUCTS") return "All products";
    const ids = (coupon.applicableProducts || []).map((product) => idOf(product));
    const names = ids
      .map((id) => products.find((product) => product._id === id)?.name)
      .filter(Boolean);
    return names.length ? names.join(", ") : `${ids.length} selected product(s)`;
  };

  return (
    <main className="min-h-screen bg-[#F7F8F2] px-4 py-6 text-[#294536] md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6C7E32]">
              Beyond Waste · Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">Coupons & Offers</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#737A70]">
              Create discounts for the whole catalogue or target selected products only.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDE1D3] bg-white px-4 py-3 text-sm font-semibold hover:bg-[#F0F5E7]"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </header>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <form onSubmit={submitForm} className="space-y-5 rounded-2xl border border-[#E1E4D9] bg-white p-5 shadow-sm md:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-[#EDF0E8] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F5E7] text-[#6C7E32]">
                  {editingId ? <Edit3 size={20} /> : <TicketPercent size={20} />}
                </span>
                <div>
                  <h2 className="text-lg font-bold">{editingId ? "Edit coupon" : "Add new coupon"}</h2>
                  <p className="mt-1 text-xs text-[#858B7E]">Fields marked with * are required.</p>
                </div>
              </div>
              {editingId && (
                <button type="button" onClick={resetForm} className="rounded-lg p-2 text-[#737A70] hover:bg-[#F5F6EF]" aria-label="Cancel edit">
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Coupon code *
                <input required maxLength={40} value={form.code} onChange={(event) => setField("code", event.target.value.toUpperCase().replace(/\s+/g, ""))} placeholder="WELCOME10" className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
              <label className="block text-sm font-medium">
                Display title *
                <input required value={form.title} onChange={(event) => setField("title", event.target.value)} placeholder="Welcome offer" className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
            </div>

            <label className="block text-sm font-medium">
              Description
              <textarea rows={2} value={form.description} onChange={(event) => setField("description", event.target.value)} placeholder="Short details shown to customers" className="mt-2 w-full resize-y rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Coupon category
                <select value={form.category} onChange={(event) => setField("category", event.target.value as CouponCategory)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] bg-white px-3 py-3">
                  <option value="DISCOUNT">Discount</option>
                  <option value="OFFER">Special offer</option>
                </select>
              </label>
              <label className="block text-sm font-medium">
                Applies to
                <select value={form.appliesTo} onChange={(event) => {
                  const value = event.target.value as AppliesTo;
                  setField("appliesTo", value);
                  if (value === "ALL_PRODUCTS") setField("applicableProducts", []);
                }} className="mt-2 w-full rounded-xl border border-[#DDE1D3] bg-white px-3 py-3">
                  <option value="ALL_PRODUCTS">All products</option>
                  <option value="SELECTED_PRODUCTS">Selected products only</option>
                </select>
              </label>
            </div>

            {form.appliesTo === "SELECTED_PRODUCTS" && (
              <div className="rounded-xl border border-[#DDE1D3] bg-[#FBFCF8] p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">Choose eligible products *</p>
                    <p className="mt-1 text-xs text-[#737A70]">{form.applicableProducts.length} selected</p>
                  </div>
                  <button type="button" onClick={() => setField("applicableProducts", products.map((product) => product._id))} className="text-xs font-semibold text-[#6C7E32] hover:underline">
                    Select all
                  </button>
                </div>
                <div className="relative mb-3">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#858B7E]" />
                  <input value={productSearch} onChange={(event) => setProductSearch(event.target.value)} placeholder="Search products" className="w-full rounded-lg border border-[#DDE1D3] bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#6C7E32]" />
                </div>
                <div className="max-h-56 space-y-1 overflow-y-auto">
                  {visibleProducts.map((product) => {
                    const checked = form.applicableProducts.includes(product._id);
                    return (
                      <label key={product._id} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 hover:bg-[#F0F5E7]">
                        <input type="checkbox" checked={checked} onChange={(event) => {
                          setField("applicableProducts", event.target.checked
                            ? [...form.applicableProducts, product._id]
                            : form.applicableProducts.filter((id) => id !== product._id));
                        }} className="h-4 w-4 accent-[#294536]" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{product.name}</span>
                          <span className="block text-xs text-[#858B7E]">{money(product.discountPrice && product.discountPrice > 0 ? product.discountPrice : product.price || 0)}</span>
                        </span>
                      </label>
                    );
                  })}
                  {visibleProducts.length === 0 && <p className="py-4 text-center text-sm text-[#858B7E]">No products found.</p>}
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Discount type
                <select value={form.discountType} onChange={(event) => setField("discountType", event.target.value as DiscountType)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] bg-white px-3 py-3">
                  <option value="PERCENTAGE">Percentage (%)</option>
                  <option value="FIXED">Fixed amount (₹)</option>
                </select>
              </label>
              <label className="block text-sm font-medium">
                Discount value *
                <input required type="number" min="0.01" max={form.discountType === "PERCENTAGE" ? 100 : undefined} step="0.01" value={form.value} onChange={(event) => setField("value", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Maximum discount (₹)
                <input type="number" min="0" step="0.01" value={form.maxDiscount} onChange={(event) => setField("maxDiscount", event.target.value)} disabled={form.discountType === "FIXED"} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none disabled:bg-[#F3F4EF]" />
                <span className="mt-1 block text-xs font-normal text-[#858B7E]">0 means no cap.</span>
              </label>
              <label className="block text-sm font-medium">
                Minimum cart value (₹)
                <input type="number" min="0" step="0.01" value={form.minOrderAmount} onChange={(event) => setField("minOrderAmount", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Starts at
                <input type="datetime-local" value={form.startDate} onChange={(event) => setField("startDate", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
              <label className="block text-sm font-medium">
                Ends at
                <input type="datetime-local" value={form.endDate} onChange={(event) => setField("endDate", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Total usage limit
                <input type="number" min="0" step="1" value={form.usageLimit} onChange={(event) => setField("usageLimit", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
                <span className="mt-1 block text-xs font-normal text-[#858B7E]">0 means unlimited.</span>
              </label>
              <label className="block text-sm font-medium">
                Uses per customer
                <input required type="number" min="1" step="1" value={form.perUserLimit} onChange={(event) => setField("perUserLimit", event.target.value)} className="mt-2 w-full rounded-xl border border-[#DDE1D3] px-3 py-3 outline-none focus:border-[#6C7E32]" />
              </label>
            </div>

            <label className="flex items-center gap-3 rounded-xl border border-[#DDE1D3] bg-[#FBFCF8] p-3 text-sm font-medium">
              <input type="checkbox" checked={form.isActive} onChange={(event) => setField("isActive", event.target.checked)} className="h-4 w-4 accent-[#294536]" />
              Coupon is active and can be used by customers
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={saving} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#294536] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#385C47] disabled:opacity-60">
                {saving ? <Loader2 className="animate-spin" size={17} /> : editingId ? <Check size={17} /> : <Plus size={17} />}
                {saving ? "Saving…" : editingId ? "Save changes" : "Create coupon"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="rounded-xl border border-[#DDE1D3] px-5 py-3.5 text-sm font-semibold hover:bg-[#F7F8F2]">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <section className="min-w-0 rounded-2xl border border-[#E1E4D9] bg-white p-5 shadow-sm md:p-7">
            <div className="flex flex-col gap-4 border-b border-[#EDF0E8] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">Existing coupons</h2>
                <p className="mt-1 text-xs text-[#858B7E]">{coupons.length} total · {coupons.filter((coupon) => coupon.isActive).length} active</p>
              </div>
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#858B7E]" />
                <input value={couponSearch} onChange={(event) => setCouponSearch(event.target.value)} placeholder="Search coupons" className="w-full rounded-lg border border-[#DDE1D3] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#6C7E32] sm:w-56" />
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16 text-[#6C7E32]">
                <Loader2 className="animate-spin" size={25} />
              </div>
            ) : visibleCoupons.length === 0 ? (
              <div className="py-16 text-center">
                <BadgePercent className="mx-auto text-[#A8B195]" size={35} />
                <p className="mt-3 font-semibold">No coupons yet</p>
                <p className="mt-1 text-sm text-[#858B7E]">Create your first coupon using the form.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {visibleCoupons.map((coupon) => (
                  <article key={coupon._id} className="rounded-xl border border-[#E7EADF] p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#F0F5E7] px-2.5 py-1 font-mono text-sm font-bold text-[#294536]">{coupon.code}</span>
                          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${coupon.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                            {coupon.isActive ? "Active" : "Inactive"}
                          </span>
                          <span className="rounded-full bg-[#FBF6DF] px-2.5 py-1 text-[10px] font-bold uppercase text-[#927A20]">{coupon.category}</span>
                        </div>
                        <h3 className="mt-3 font-bold">{coupon.title}</h3>
                        {coupon.description && <p className="mt-1 text-sm text-[#737A70]">{coupon.description}</p>}
                        <p className="mt-2 text-sm font-semibold text-[#6C7E32]">
                          {coupon.discountType === "PERCENTAGE" ? `${coupon.value}% off` : `${money(coupon.value)} off`}
                          {coupon.discountType === "PERCENTAGE" && coupon.maxDiscount ? ` · max ${money(coupon.maxDiscount)}` : ""}
                        </p>
                        <p className="mt-1 break-words text-xs text-[#737A70]">
                          {selectedProductNames(coupon)}
                        </p>
                        <p className="mt-1 text-xs text-[#858B7E]">
                          Min. order {money(coupon.minOrderAmount || 0)} · Used {coupon.usageCount || 0}{coupon.usageLimit ? ` / ${coupon.usageLimit}` : " / unlimited"}
                        </p>
                        {(coupon.startDate || coupon.endDate) && (
                          <p className="mt-1 text-xs text-[#858B7E]">
                            {coupon.startDate ? new Date(coupon.startDate).toLocaleString() : "Immediately"}
                            {" — "}
                            {coupon.endDate ? new Date(coupon.endDate).toLocaleString() : "No expiry"}
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button type="button" onClick={() => editCoupon(coupon)} title="Edit coupon" className="rounded-lg border border-[#DDE1D3] p-2.5 hover:bg-[#F0F5E7]"><Edit3 size={16} /></button>
                        <button type="button" onClick={() => void toggleCoupon(coupon)} title={coupon.isActive ? "Deactivate coupon" : "Activate coupon"} className="rounded-lg border border-[#DDE1D3] p-2.5 hover:bg-[#F0F5E7]">{coupon.isActive ? <X size={16} /> : <Check size={16} />}</button>
                        <button type="button" onClick={() => void deleteCoupon(coupon)} title="Delete coupon" className="rounded-lg border border-[#E7C6BD] p-2.5 text-[#945342] hover:bg-[#FFF1EE]"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
};

export default CouponManagement;
