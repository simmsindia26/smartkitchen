import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  Upload,
  X,
  Loader2,
  FileText,
  Video,
  Music,
  Archive,
  File,
} from "lucide-react";

import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
}

interface Festival {
  _id: string;
  name: string;
}

interface FormValues {
  name: string;
  slug: string;
  productType: "PHYSICAL" | "DIGITAL";
  category: string;
  festival: string;
  price: number;
  discountPrice: number;
  stock: number;
  sku: string;
  featured: boolean;
  status: string;
  shortDescription: string;
  description: string;

  paymentOption: "PREPAID" | "COD" | "ADVANCE_25_COD";
}

const AddProduct = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      productType: "PHYSICAL",
      featured: false,
      status: "ACTIVE",
      stock: 0,
      price: 0,
      discountPrice: 0,
      paymentOption: "PREPAID",
    },
  });

  const productType = watch("productType");
  const paymentOption = watch("paymentOption");

  const [categories, setCategories] = useState<Category[]>([]);
  const [festivals, setFestivals] = useState<Festival[]>([]);

  const [images, setImages] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  const [digitalFile, setDigitalFile] = useState<File | null>(null);
  const [digitalFileName, setDigitalFileName] = useState("");

  /* ---------------------------------------------------------------------- */
  /* LOAD CATEGORIES + FESTIVALS                                             */
  /* ---------------------------------------------------------------------- */

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [categoryRes, festivalRes] = await Promise.all([
        api.get("/categories"),
        api.get("/festivals"),
      ]);

      setCategories(categoryRes.data.data || []);
      setFestivals(festivalRes.data.data?.festivals || []);
    } catch (err) {
      console.error(err);

      toast.error("Failed to load categories and festivals");
    }
  };

  /* ---------------------------------------------------------------------- */
  /* PRODUCT TYPE                                                            */
  /* ---------------------------------------------------------------------- */

  const handleProductTypeChange = (
    type: "PHYSICAL" | "DIGITAL"
  ) => {
    setValue("productType", type);

    if (type === "DIGITAL") {
      setValue("stock", 0);
    }

    if (type === "PHYSICAL") {
      setDigitalFile(null);
      setDigitalFileName("");
    }
  };

  /* ---------------------------------------------------------------------- */
  /* IMAGE CHANGE                                                            */
  /* ---------------------------------------------------------------------- */

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    setImages((prev) => [
      ...prev,
      ...files,
    ]);

    setPreview((prev) => [
      ...prev,
      ...files.map((file) =>
        URL.createObjectURL(file)
      ),
    ]);

    e.target.value = "";
  };

  /* ---------------------------------------------------------------------- */
  /* REMOVE IMAGE                                                            */
  /* ---------------------------------------------------------------------- */

  const removeImage = (index: number) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setPreview((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  /* ---------------------------------------------------------------------- */
  /* DIGITAL FILE                                                            */
  /* ---------------------------------------------------------------------- */

  const digitalFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setDigitalFile(file);
    setDigitalFileName(file.name);
  };

  const removeDigitalFile = () => {
    setDigitalFile(null);
    setDigitalFileName("");
  };

  /* ---------------------------------------------------------------------- */
  /* SLUG                                                                    */
  /* ---------------------------------------------------------------------- */

  const generateSlug = (value: string) => {
    const slug = value
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    setValue("slug", slug);
  };

  /* ---------------------------------------------------------------------- */
  /* DIGITAL FILE ICON                                                       */
  /* ---------------------------------------------------------------------- */

  const getFileIcon = () => {
    if (!digitalFile) {
      return <File size={40} />;
    }

    const type = digitalFile.type.toLowerCase();

    if (type.includes("pdf")) {
      return <FileText size={40} />;
    }

    if (type.includes("video")) {
      return <Video size={40} />;
    }

    if (type.includes("audio")) {
      return <Music size={40} />;
    }

    if (
      type.includes("zip") ||
      type.includes("rar") ||
      type.includes("7z")
    ) {
      return <Archive size={40} />;
    }

    return <File size={40} />;
  };

  /* ---------------------------------------------------------------------- */
  /* SUBMIT                                                                  */
  /* ---------------------------------------------------------------------- */

  const onSubmit = async (
    data: FormValues
  ) => {
    try {
      /* -------------------------------------------------------------- */
      /* DIGITAL VALIDATION                                             */
      /* -------------------------------------------------------------- */

      if (
        data.productType === "DIGITAL" &&
        !digitalFile
      ) {
        toast.error(
          "Please upload a digital product file"
        );

        return;
      }

      /* -------------------------------------------------------------- */
      /* FORM DATA                                                       */
      /* -------------------------------------------------------------- */

      const formData = new FormData();

      formData.append(
        "name",
        data.name
      );

      formData.append(
        "slug",
        data.slug
      );

      formData.append(
        "productType",
        data.productType
      );

      formData.append(
        "category",
        data.category
      );

      if (data.festival) {
        formData.append(
          "festival",
          data.festival
        );
      }

      formData.append(
        "price",
        String(data.price)
      );

      formData.append(
        "discountPrice",
        String(data.discountPrice || 0)
      );

      /*
       * PAYMENT OPTION
       *
       * PREPAID:
       * 100% online
       *
       * COD:
       * 100% cash on delivery
       *
       * ADVANCE_25_COD:
       * 25% online + 75% COD
       */
      formData.append(
        "paymentOption",
        data.paymentOption
      );

      /*
       * Digital products don't use stock.
       */
      formData.append(
        "stock",
        data.productType === "DIGITAL"
          ? "0"
          : String(data.stock || 0)
      );

      if (data.sku) {
        formData.append(
          "sku",
          data.sku
        );
      }

      formData.append(
        "featured",
        String(data.featured)
      );

      formData.append(
        "status",
        data.status
      );

      formData.append(
        "shortDescription",
        data.shortDescription || ""
      );

      formData.append(
        "description",
        data.description || ""
      );

      /* -------------------------------------------------------------- */
      /* IMAGES                                                          */
      /* -------------------------------------------------------------- */

      images.forEach((image) => {
        formData.append(
          "images",
          image
        );
      });

      /* -------------------------------------------------------------- */
      /* DIGITAL FILE                                                    */
      /* -------------------------------------------------------------- */

      if (
        data.productType === "DIGITAL" &&
        digitalFile
      ) {
        formData.append(
          "digitalFile",
          digitalFile
        );
      }

      /* -------------------------------------------------------------- */
      /* CREATE                                                          */
      /* -------------------------------------------------------------- */

      await api.post(
        "/products",
        formData
      );

      toast.success(
        "Product created successfully"
      );

      navigate("/products");
    } catch (error: any) {
      console.error(
        "CREATE PRODUCT ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Something went wrong."
      );
    }
  };

  /* ---------------------------------------------------------------------- */
  /* UI                                                                      */
  /* ---------------------------------------------------------------------- */

  return (
    <div className="pb-12">

      {/* ---------------------------------------------------------------- */}
      {/* HEADER                                                            */}
      {/* ---------------------------------------------------------------- */}

      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Add Product
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new physical or digital product.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8"
      >

        {/* ============================================================ */}
        {/* BASIC INFORMATION                                             */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Basic Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* PRODUCT NAME */}
            <div>
              <label className="font-medium">
                Product Name
              </label>

              <input
                {...register("name", {
                  required:
                    "Product name is required",
                })}
                onChange={(e) => {
                  generateSlug(
                    e.target.value
                  );

                  setValue(
                    "name",
                    e.target.value
                  );
                }}
                placeholder="Enter product name"
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />
            </div>

            {/* PRODUCT TYPE */}
            <div>
              <label className="font-medium">
                Product Type
              </label>

              <select
                {...register("productType")}
                onChange={(e) =>
                  handleProductTypeChange(
                    e.target.value as
                      | "PHYSICAL"
                      | "DIGITAL"
                  )
                }
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              >
                <option value="PHYSICAL">
                  Physical Product
                </option>

                <option value="DIGITAL">
                  Digital Product
                </option>
              </select>

              <p className="mt-2 text-sm text-slate-500">
                {productType ===
                "PHYSICAL"
                  ? "A product that requires physical delivery."
                  : "A downloadable or digital product such as PDF, video, audio, ebook, etc."}
              </p>
            </div>

            {/* SLUG */}
            <div>
              <label className="font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                placeholder="product-slug"
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="font-medium">
                Category
              </label>

              <select
                {...register("category", {
                  required:
                    "Category is required",
                })}
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              >
                <option value="">
                  Select Category
                </option>

                {categories.map(
                  (category) => (
                    <option
                      key={category._id}
                      value={category._id}
                    >
                      {category.name}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* FESTIVAL */}
            <div>
              <label className="font-medium">
                Festival
              </label>

              <select
                {...register("festival")}
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              >
                <option value="">
                  No Festival
                </option>

                {festivals.map(
                  (festival) => (
                    <option
                      key={festival._id}
                      value={festival._id}
                    >
                      {festival.name}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* SKU */}
            <div>
              <label className="font-medium">
                SKU
              </label>

              <input
                {...register("sku")}
                placeholder="BW-001"
                className="mt-2 h-12 w-full rounded-xl border px-4 uppercase outline-none focus:border-emerald-500"
              />
            </div>

          </div>
        </div>

        {/* ============================================================ */}
        {/* PRICING                                                       */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Pricing
          </h2>

          <div className="grid gap-6 md:grid-cols-4">

            {/* SALE PRICE */}
            <div>
              <label className="font-medium">
                Sale Price
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                {...register("price", {
                  valueAsNumber: true,
                  required:
                    "Price is required",
                })}
                placeholder="0"
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />
            </div>

            {/* DISCOUNT PRICE */}
            <div>
              <label className="font-medium">
                Discount Price
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                {...register(
                  "discountPrice",
                  {
                    valueAsNumber: true,
                  }
                )}
                placeholder="0"
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />
            </div>

            {/* STOCK */}
            {productType ===
              "PHYSICAL" && (
              <div>
                <label className="font-medium">
                  Stock
                </label>

                <input
                  type="number"
                  min="0"
                  {...register("stock", {
                    valueAsNumber: true,
                  })}
                  placeholder="0"
                  className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {/* STATUS */}
            <div>
              <label className="font-medium">
                Status
              </label>

              <select
                {...register("status")}
                className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              >
                <option value="ACTIVE">
                  ACTIVE
                </option>

                <option value="DRAFT">
                  DRAFT
                </option>

                <option value="OUT_OF_STOCK">
                  OUT OF STOCK
                </option>
              </select>
            </div>

          </div>

          {productType ===
            "DIGITAL" && (
            <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
              Digital products do not require stock.
            </div>
          )}

        </div>

        {/* ============================================================ */}
        {/* PAYMENT OPTION                                                */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Payment Option
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Select how customers should pay for this product.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {/* PREPAID */}
            <label className="cursor-pointer">
              <input
                type="radio"
                value="PREPAID"
                {...register("paymentOption")}
                className="peer sr-only"
              />

              <div
                className={`
                  h-full rounded-2xl border-2 p-5
                  transition-all
                  ${
                    paymentOption === "PREPAID"
                      ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                      : "border-slate-200 bg-white hover:border-emerald-300"
                  }
                `}
              >
                <div className="flex items-start gap-3">

                  <div
                    className={`
                      mt-0.5 flex h-5 w-5 shrink-0
                      items-center justify-center
                      rounded-full border-2
                      ${
                        paymentOption === "PREPAID"
                          ? "border-emerald-600"
                          : "border-slate-300"
                      }
                    `}
                  >
                    {paymentOption ===
                      "PREPAID" && (
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Prepaid
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Customer pays 100% online before
                      the order is processed.
                    </p>

                    <div className="mt-4 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      100% Online
                    </div>
                  </div>

                </div>
              </div>
            </label>

            {/* COD */}
            <label className="cursor-pointer">
              <input
                type="radio"
                value="COD"
                {...register("paymentOption")}
                className="peer sr-only"
              />

              <div
                className={`
                  h-full rounded-2xl border-2 p-5
                  transition-all
                  ${
                    paymentOption === "COD"
                      ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                      : "border-slate-200 bg-white hover:border-emerald-300"
                  }
                `}
              >
                <div className="flex items-start gap-3">

                  <div
                    className={`
                      mt-0.5 flex h-5 w-5 shrink-0
                      items-center justify-center
                      rounded-full border-2
                      ${
                        paymentOption === "COD"
                          ? "border-emerald-600"
                          : "border-slate-300"
                      }
                    `}
                  >
                    {paymentOption ===
                      "COD" && (
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Cash on Delivery
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Customer pays the complete amount
                      when the product is delivered.
                    </p>

                    <div className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      100% COD
                    </div>
                  </div>

                </div>
              </div>
            </label>

            {/* 25% ADVANCE + COD */}
            <label className="cursor-pointer">
              <input
                type="radio"
                value="ADVANCE_25_COD"
                {...register("paymentOption")}
                className="peer sr-only"
              />

              <div
                className={`
                  h-full rounded-2xl border-2 p-5
                  transition-all
                  ${
                    paymentOption ===
                    "ADVANCE_25_COD"
                      ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                      : "border-slate-200 bg-white hover:border-emerald-300"
                  }
                `}
              >
                <div className="flex items-start gap-3">

                  <div
                    className={`
                      mt-0.5 flex h-5 w-5 shrink-0
                      items-center justify-center
                      rounded-full border-2
                      ${
                        paymentOption ===
                        "ADVANCE_25_COD"
                          ? "border-emerald-600"
                          : "border-slate-300"
                      }
                    `}
                  >
                    {paymentOption ===
                      "ADVANCE_25_COD" && (
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      25% Advance + COD
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Customer pays 25% online and the
                      remaining 75% at delivery.
                    </p>

                    <div className="mt-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                      25% Online · 75% COD
                    </div>
                  </div>

                </div>
              </div>
            </label>

          </div>
        </div>

        {/* ============================================================ */}
        {/* DIGITAL FILE                                                  */}
        {/* ============================================================ */}

        {productType ===
          "DIGITAL" && (
          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-2 text-2xl font-semibold">
              Digital Product File
            </h2>

            <p className="mb-6 text-slate-500">
              Upload the file customers will receive
              after purchasing this product.
            </p>

            {!digitalFile ? (

              <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500 hover:bg-emerald-50">

                <Upload size={40} />

                <p className="mt-3 font-medium">
                  Click to upload digital file
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  PDF, Video, Audio, Ebook, ZIP,
                  Document, etc.
                </p>

                <input
                  hidden
                  type="file"
                  onChange={digitalFileChange}
                />

              </label>

            ) : (

              <div className="flex items-center justify-between rounded-2xl border bg-slate-50 p-5">

                <div className="flex items-center gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white shadow-sm">
                    {getFileIcon()}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {digitalFileName}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {(
                        digitalFile.size /
                        1024 /
                        1024
                      ).toFixed(2)}{" "}
                      MB
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={removeDigitalFile}
                  className="rounded-full bg-red-500 p-2 text-white hover:bg-red-600"
                >
                  <X size={18} />
                </button>

              </div>
            )}

          </div>
        )}

        {/* ============================================================ */}
        {/* PRODUCT IMAGES                                                */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-2 text-2xl font-semibold">
            Product Images
          </h2>

          <p className="mb-6 text-slate-500">
            Upload product images for the store.
          </p>

          <label className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500 hover:bg-emerald-50">

            <Upload size={40} />

            <p className="mt-3 font-medium">
              Click to Upload Images
            </p>

            <p className="mt-1 text-sm text-slate-500">
              PNG, JPG, WEBP
            </p>

            <input
              multiple
              hidden
              type="file"
              accept="image/*"
              onChange={imageChange}
            />

          </label>

          {/* IMAGE PREVIEWS */}

          {preview.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-6">

              {preview.map(
                (img, index) => (
                  <div
                    key={index}
                    className="relative"
                  >

                    <img
                      src={img}
                      alt={`Product ${index + 1}`}
                      className="h-28 w-full rounded-xl object-cover"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeImage(index)
                      }
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                    >
                      <X size={15} />
                    </button>

                  </div>
                )
              )}

            </div>
          )}

        </div>

        {/* ============================================================ */}
        {/* DESCRIPTION                                                   */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Description
          </h2>

          <textarea
            rows={3}
            {...register(
              "shortDescription"
            )}
            placeholder="Short Description"
            className="mb-5 w-full rounded-xl border p-4 outline-none focus:border-emerald-500"
          />

          <textarea
            rows={8}
            {...register(
              "description"
            )}
            placeholder="Product Description"
            className="w-full rounded-xl border p-4 outline-none focus:border-emerald-500"
          />

        </div>

        {/* ============================================================ */}
        {/* FEATURED                                                       */}
        {/* ============================================================ */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <label className="flex cursor-pointer items-center gap-3">

            <input
              type="checkbox"
              {...register("featured")}
              className="h-5 w-5"
            />

            <span className="font-medium">
              Featured Product
            </span>

          </label>

        </div>

        {/* ============================================================ */}
        {/* ACTIONS                                                        */}
        {/* ============================================================ */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate("/products")
            }
            className="rounded-xl border px-8 py-3 font-medium hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting && (
              <Loader2
                className="animate-spin"
                size={18}
              />
            )}

            Create Product
          </button>

        </div>

      </form>
    </div>
  );
};

export default AddProduct;
