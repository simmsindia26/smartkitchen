import {
  useEffect,
  useState,
} from "react";

import type { FormEvent } from "react";

import {
  ArrowLeft,
  Save,
  X,
  Upload,
  FileText,
  Video,
  Music,
  Archive,
  File,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { toast } from "sonner";

import api from "../../services/api";
import RichTextEditor from "../components/RichTextEditor";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface Brand {
  _id: string;
  name: string;
  slug?: string;
}

interface Festival {
  _id: string;
  name: string;
  slug: string;
}

interface DigitalProduct {
  fileType:
    | "PDF"
    | "VIDEO"
    | "AUDIO"
    | "EBOOK"
    | "ZIP"
    | "DOCUMENT"
    | "OTHER";

  fileUrl?: string;
  public_id?: string;
  fileName?: string;
  fileSize?: number;
  duration?: number;
}

interface Product {
  _id: string;

  name: string;

  slug: string;

  productType:
    | "PHYSICAL"
    | "DIGITAL";

  category?: Category | string;

  categories?: (Category | string)[];

  brand?: Brand | string | null;

  festival?: Festival | null;

  shortDescription?: string;

  description?: string;

  youtubeVideoUrl?: string;

  price: number;

  discountPrice: number;

  stock: number;

  weight?: number;

  height?: number;

  length?: number;

  breadth?: number;

  sku?: string;

  featured: boolean;

  status: string;

  images?: {
    url: string;
    public_id?: string;
  }[];

  digitalProduct?: DigitalProduct;
}

interface FormState {
  name: string;

  productType:
    | "PHYSICAL"
    | "DIGITAL";

  categories: string[];

  brand: string;

  festival: string;

  shortDescription: string;

  description: string;

  youtubeVideoUrl: string;

  price: string;

  discountPrice: string;

  stock: string;

  weight: string;

  height: string;

  length: string;

  breadth: string;

  sku: string;

  featured: boolean;

  status: string;
}

const EditProduct = () => {
  /*
   * ADMIN PRODUCT ROUTE USES ID
   *
   * /products/edit/:id
   */

  const { id } =
    useParams<{
      id: string;
    }>();

  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [brands, setBrands] =
    useState<Brand[]>([]);

  const [festivals, setFestivals] =
    useState<Festival[]>([]);

  const [product, setProduct] =
    useState<Product | null>(null);

  const [images, setImages] =
    useState<File[]>([]);

  const [digitalFile, setDigitalFile] =
    useState<File | null>(null);

  /* ======================================================================== */
  /* FORM                                                                     */
  /* ======================================================================== */

  const [form, setForm] =
    useState<FormState>({
      name: "",

      productType:
        "PHYSICAL",

      categories: [],

      brand: "",

      festival: "",

      shortDescription: "",

      description: "",

      youtubeVideoUrl: "",

      price: "",

      discountPrice: "",

      stock: "",

      weight: "",

      height: "",

      length: "",

      breadth: "",

      sku: "",

      featured: false,

      status: "ACTIVE",
    });

  /* ======================================================================== */
  /* LOAD DATA                                                                */
  /* ======================================================================== */

  useEffect(() => {
    if (!id) return;

    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        productRes,
        categoryRes,
        brandRes,
        festivalRes,
      ] = await Promise.all([
        /*
         * IMPORTANT:
         * Admin product is fetched by ID.
         */

        api.get(
          `/products/admin/${id}`
        ),

        api.get(
          "/categories"
        ),

        api.get(
          "/brands"
        ),

        api.get(
          "/festivals"
        ),
      ]);

      const productData =
        productRes.data?.data;

      if (!productData) {
        throw new Error(
          "Product not found"
        );
      }

      setProduct(
        productData
      );

      /* -------------------------------------------------------------- */
      /* FORM DATA                                                       */
      /* -------------------------------------------------------------- */

      setForm({
        name:
          productData.name ||
          "",

        productType:
          productData.productType ===
          "DIGITAL"
            ? "DIGITAL"
            : "PHYSICAL",

        categories: Array.isArray(productData.categories) && productData.categories.length
          ? productData.categories.map((item: Category | string) =>
              typeof item === "string" ? item : item._id
            )
          : productData.category
            ? [typeof productData.category === "string"
                ? productData.category
                : productData.category._id]
            : [],

        brand:
          typeof productData.brand === "string"
            ? productData.brand
            : productData.brand?._id || "",

        festival:
          productData.festival?._id ||
          productData.festival ||
          "",

        shortDescription:
          productData.shortDescription ||
          "",

        description:
          productData.description ||
          "",

        youtubeVideoUrl:
          productData.youtubeVideoUrl ||
          "",

        price:
          String(
            productData.price ??
              ""
          ),

        discountPrice:
          String(
            productData.discountPrice ??
              ""
          ),

        stock:
          String(
            productData.stock ??
              ""
          ),

        weight: String(productData.weight ?? 0),

        height: String(productData.height ?? 0),

        length: String(productData.length ?? 0),

        breadth: String(productData.breadth ?? 0),

        sku:
          productData.sku ||
          "",

        featured:
          Boolean(
            productData.featured
          ),

        status:
          productData.status ||
          "ACTIVE",
      });

      /* -------------------------------------------------------------- */
      /* CATEGORIES                                                      */
      /* -------------------------------------------------------------- */

      const categoryData =
        categoryRes.data?.data;

      setCategories(
        Array.isArray(categoryData)
          ? categoryData
          : categoryData?.categories ||
              []
      );

      /* -------------------------------------------------------------- */
      /* BRANDS                                                          */
      /* -------------------------------------------------------------- */

      const brandData = brandRes.data?.data;

      setBrands(
        Array.isArray(brandData)
          ? brandData
          : brandData?.brands || []
      );

      /* -------------------------------------------------------------- */
      /* FESTIVALS                                                       */
      /* -------------------------------------------------------------- */

      const festivalData =
        festivalRes.data?.data;

      setFestivals(
        Array.isArray(festivalData)
          ? festivalData
          : festivalData?.festivals ||
              []
      );
    } catch (error) {
      console.error(
        "Failed to load edit product:",
        error
      );

      toast.error(
        "Unable to load product."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ======================================================================== */
  /* UPDATE FIELD                                                             */
  /* ======================================================================== */

  const updateField = <
    K extends keyof FormState
  >(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  /* ======================================================================== */
  /* PRODUCT TYPE                                                             */
  /* ======================================================================== */

  const handleProductTypeChange = (
    type:
      | "PHYSICAL"
      | "DIGITAL"
  ) => {
    updateField(
      "productType",
      type
    );

    if (type === "DIGITAL") {
      updateField(
        "stock",
        "0"
      );
    }

    if (type === "PHYSICAL") {
      setDigitalFile(null);
    }
  };

  /* ======================================================================== */
  /* IMAGE CHANGE                                                             */
  /* ======================================================================== */

  const handleImages = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files) return;

    setImages((previous) => [
      ...previous,
      ...Array.from(e.target.files || []),
    ]);
    e.target.value = "";
  };

  const removeNewImage = (index: number) => {
    setImages((previous) => previous.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setProduct((previous) => {
      if (!previous) return previous;
      return {
        ...previous,
        images: (previous.images || []).filter((_, i) => i !== index),
      };
    });
  };

  /* ======================================================================== */
  /* DIGITAL FILE                                                             */
  /* ======================================================================== */

  const handleDigitalFile = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setDigitalFile(file);
  };

  const removeDigitalFile = () => {
    setDigitalFile(null);
  };

  /* ======================================================================== */
  /* FILE ICON                                                                */
  /* ======================================================================== */

  const getFileIcon = (
    file: File
  ) => {
    const type =
      file.type.toLowerCase();

    if (type.includes("pdf")) {
      return (
        <FileText size={36} />
      );
    }

    if (type.includes("video")) {
      return (
        <Video size={36} />
      );
    }

    if (type.includes("audio")) {
      return (
        <Music size={36} />
      );
    }

    if (
      type.includes("zip") ||
      type.includes("rar") ||
      type.includes("7z")
    ) {
      return (
        <Archive size={36} />
      );
    }

    return (
      <File size={36} />
    );
  };

  /* ======================================================================== */
  /* SUBMIT                                                                   */
  /* ======================================================================== */

  const handleSubmit = async (
    e: FormEvent
  ) => {
    e.preventDefault();

    if (!id) {
      toast.error(
        "Product ID is missing."
      );

      return;
    }

    /* -------------------------------------------------------------- */
    /* DIGITAL VALIDATION                                             */
    /* -------------------------------------------------------------- */

    /*
     * If changing an existing product to DIGITAL,
     * a digital file must already exist or a new one
     * must be uploaded.
     */

    if (
      form.productType ===
        "DIGITAL" &&
      !digitalFile &&
      !product?.digitalProduct
        ?.fileUrl
    ) {
      toast.error(
        "Please upload a digital product file."
      );

      return;
    }

    try {
      setSaving(true);

      const formData =
        new FormData();

      /* ------------------------------------------------------------ */
      /* BASIC                                                        */
      /* ------------------------------------------------------------ */

      formData.append(
        "name",
        form.name
      );

      formData.append(
        "productType",
        form.productType
      );

      if (!form.categories.length) {
        toast.error("Please select at least one category.");
        setSaving(false);
        return;
      }

      formData.append("categories", JSON.stringify(form.categories));
      // Keep first selected category as the legacy primary category.
      formData.append("category", form.categories[0]);

      if (form.brand) {
        formData.append("brand", form.brand);
      } else {
        formData.append("brand", "");
      }

      if (form.festival) {
        formData.append(
          "festival",
          form.festival
        );
      } else {
        formData.append(
          "festival",
          ""
        );
      }

      /* ------------------------------------------------------------ */
      /* DESCRIPTION                                                   */
      /* ------------------------------------------------------------ */

      formData.append(
        "shortDescription",
        form.shortDescription
      );

      formData.append(
        "description",
        form.description
      );

      formData.append(
        "youtubeVideoUrl",
        form.youtubeVideoUrl || ""
      );

      /* ------------------------------------------------------------ */
      /* PRICING                                                       */
      /* ------------------------------------------------------------ */

      formData.append(
        "price",
        form.price
      );

      formData.append(
        "discountPrice",
        form.discountPrice
      );

      /* ------------------------------------------------------------ */
      /* STOCK                                                         */
      /* ------------------------------------------------------------ */

      formData.append(
        "stock",
        form.productType ===
          "DIGITAL"
          ? "0"
          : form.stock
      );

      formData.append(
        "weight",
        form.productType === "DIGITAL" ? "0" : form.weight || "0"
      );
      formData.append(
        "height",
        form.productType === "DIGITAL" ? "0" : form.height || "0"
      );
      formData.append(
        "length",
        form.productType === "DIGITAL" ? "0" : form.length || "0"
      );
      formData.append(
        "breadth",
        form.productType === "DIGITAL" ? "0" : form.breadth || "0"
      );

      /* ------------------------------------------------------------ */
      /* SKU                                                           */
      /* ------------------------------------------------------------ */

      formData.append(
        "sku",
        form.sku
      );

      /* ------------------------------------------------------------ */
      /* SETTINGS                                                      */
      /* ------------------------------------------------------------ */

      formData.append(
        "featured",
        String(
          form.featured
        )
      );

      formData.append(
        "status",
        form.status
      );

      /* ------------------------------------------------------------ */
      /* KEEP ONLY EXISTING IMAGES THAT HAVE NOT BEEN REMOVED          */
      /* ------------------------------------------------------------ */

      formData.append(
        "existingImages",
        JSON.stringify(product?.images || [])
      );

      /* NEW IMAGES                                                    */
      /* ------------------------------------------------------------ */

      images.forEach(
        (image) => {
          formData.append(
            "images",
            image
          );
        }
      );

      /* ------------------------------------------------------------ */
      /* NEW DIGITAL FILE                                              */
      /* ------------------------------------------------------------ */

      if (
        form.productType ===
          "DIGITAL" &&
        digitalFile
      ) {
        formData.append(
          "digitalFile",
          digitalFile
        );
      }

      /* ------------------------------------------------------------ */
      /* UPDATE                                                        */
      /* ------------------------------------------------------------ */

      await api.put(
        `/products/${id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success(
        "Product updated successfully."
      );

      /*
       * Stay ID based for admin.
       */

      navigate(
        `/products/${id}`
      );
    } catch (error: any) {
      console.error(
        "Update product error:",
        error
      );

      toast.error(
        error.response?.data
          ?.message ||
          "Unable to update product."
      );
    } finally {
      setSaving(false);
    }
  };

  /* ======================================================================== */
  /* LOADING                                                                  */
  /* ======================================================================== */

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center text-slate-500">
        Loading Product...
      </div>
    );
  }

  /* ======================================================================== */
  /* NOT FOUND                                                                */
  /* ======================================================================== */

  if (!product) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center">

        <h2 className="text-2xl font-bold">
          Product Not Found
        </h2>

        <Link
          to="/products"
          className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-white"
        >
          Back to Products
        </Link>

      </div>
    );
  }

  /* ======================================================================== */
  /* UI                                                                       */
  /* ======================================================================== */

  return (
    <div className="space-y-8">

      {/* ================================================================== */}
      {/* HEADER                                                             */}
      {/* ================================================================== */}

      <div>

        <Link
          to={`/products/${product._id}`}
          className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />

          Back to Product
        </Link>

        <h1 className="text-4xl font-bold">
          Edit Product
        </h1>

        <p className="mt-2 text-slate-500">
          {product.name}
        </p>

      </div>

      {/* ================================================================== */}
      {/* FORM                                                               */}
      {/* ================================================================== */}

      <form
        onSubmit={
          handleSubmit
        }
        className="space-y-8"
      >

        {/* ================================================================ */}
        {/* BASIC INFORMATION                                                */}
        {/* ================================================================ */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold">
            Product Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* NAME */}

            <Field
              label="Product Name"
              required
            >

              <input
                value={
                  form.name
                }
                onChange={(e) =>
                  updateField(
                    "name",
                    e.target.value
                  )
                }
                required
                className="input"
              />

            </Field>

            {/* PRODUCT TYPE */}

            <Field
              label="Product Type"
              required
            >

              <select
                value={
                  form.productType
                }
                onChange={(e) =>
                  handleProductTypeChange(
                    e.target
                      .value as
                      | "PHYSICAL"
                      | "DIGITAL"
                  )
                }
                className="input"
              >

                <option value="PHYSICAL">
                  Physical Product
                </option>

                <option value="DIGITAL">
                  Digital Product
                </option>

              </select>

            </Field>

            {/* SKU */}

            <Field label="SKU">

              <input
                value={
                  form.sku
                }
                onChange={(e) =>
                  updateField(
                    "sku",
                    e.target.value
                  )
                }
                className="input uppercase"
              />

            </Field>

            {/* MULTIPLE CATEGORIES */}

            <Field
              label="Categories (select one or more)"
              required
            >
              <div className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
                {categories.map((category) => {
                  const selected = form.categories.includes(category._id);
                  return (
                    <label
                      key={category._id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${
                        selected
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => {
                          const next = e.target.checked
                            ? [...form.categories, category._id]
                            : form.categories.filter((categoryId) => categoryId !== category._id);
                          updateField("categories", next);
                        }}
                        className="h-4 w-4 accent-emerald-600"
                      />
                      <span className="text-sm font-medium">{category.name}</span>
                    </label>
                  );
                })}
                {categories.length === 0 && (
                  <p className="text-sm text-slate-500">No categories available. Create a category first.</p>
                )}
              </div>
              {form.categories.length > 0 && (
                <p className="mt-2 text-sm text-emerald-700">
                  {form.categories.length} categor{form.categories.length === 1 ? "y" : "ies"} selected
                </p>
              )}
            </Field>

            {/* BRAND */}

            <Field label="Brand">
              <select
                value={form.brand}
                onChange={(e) =>
                  updateField("brand", e.target.value)
                }
                className="input"
              >
                <option value="">No Brand</option>

                {brands.map((brand) => (
                  <option key={brand._id} value={brand._id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </Field>

            {/* FESTIVAL */}

            <Field label="Festival">

              <select
                value={
                  form.festival
                }
                onChange={(e) =>
                  updateField(
                    "festival",
                    e.target.value
                  )
                }
                className="input"
              >

                <option value="">
                  No Festival
                </option>

                {festivals.map(
                  (festival) => (
                    <option
                      key={
                        festival._id
                      }
                      value={
                        festival._id
                      }
                    >
                      {
                        festival.name
                      }
                    </option>
                  )
                )}

              </select>

            </Field>

          </div>

        </div>

        {/* ================================================================ */}
        {/* PRICING                                                          */}
        {/* ================================================================ */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold">
            Pricing & Inventory
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            {/* PRICE */}

            <Field
              label="Price"
              required
            >

              <input
                type="number"
                min="0"
                step="0.01"
                value={
                  form.price
                }
                onChange={(e) =>
                  updateField(
                    "price",
                    e.target.value
                  )
                }
                required
                className="input"
              />

            </Field>

            {/* DISCOUNT */}

            <Field label="Discount Price">

              <input
                type="number"
                min="0"
                step="0.01"
                value={
                  form.discountPrice
                }
                onChange={(e) =>
                  updateField(
                    "discountPrice",
                    e.target.value
                  )
                }
                className="input"
              />

            </Field>

            {/* STOCK */}

            {form.productType ===
              "PHYSICAL" && (
              <Field
                label="Stock"
                required
              >

                <input
                  type="number"
                  min="0"
                  value={
                    form.stock
                  }
                  onChange={(e) =>
                    updateField(
                      "stock",
                      e.target.value
                    )
                  }
                  required
                  className="input"
                />

              </Field>
            )}

            {form.productType === "PHYSICAL" && (
              <>
                <Field label="Weight (kg)">
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    value={form.weight}
                    onChange={(e) => updateField("weight", e.target.value)}
                    className="input"
                  />
                </Field>

                <Field label="Length (m)">
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    value={form.length}
                    onChange={(e) => updateField("length", e.target.value)}
                    className="input"
                  />
                </Field>

                <Field label="Breadth (m)">
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    value={form.breadth}
                    onChange={(e) => updateField("breadth", e.target.value)}
                    className="input"
                  />
                </Field>

                <Field label="Height (m)">
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    value={form.height}
                    onChange={(e) => updateField("height", e.target.value)}
                    className="input"
                  />
                </Field>
              </>
            )}

          </div>

          {form.productType ===
            "DIGITAL" && (
            <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
              Digital products do not require stock.
            </div>
          )}

        </div>

        {/* ================================================================ */}
        {/* DIGITAL FILE                                                     */}
        {/* ================================================================ */}

        {form.productType ===
          "DIGITAL" && (
          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <h2 className="mb-2 text-xl font-bold">
              Digital Product
            </h2>

            <p className="mb-6 text-sm text-slate-500">
              Upload a new file only if you want to
              replace the current digital product file.
            </p>

            {/* CURRENT FILE */}

            {product.digitalProduct
              ?.fileUrl &&
              !digitalFile && (
                <div className="mb-6 rounded-2xl border bg-slate-50 p-5">

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white">
                        <FileText
                          size={30}
                        />
                      </div>

                      <div>

                        <p className="font-semibold">
                          Current File
                        </p>

                        <p className="text-sm text-slate-500">
                          {
                            product
                              .digitalProduct
                              .fileName
                          }
                        </p>

                        {product
                          .digitalProduct
                          .fileSize ? (
                          <p className="mt-1 text-xs text-slate-400">
                            {(
                              product
                                .digitalProduct
                                .fileSize /
                              1024 /
                              1024
                            ).toFixed(
                              2
                            )}{" "}
                            MB
                          </p>
                        ) : null}

                      </div>

                    </div>

                    {product
                      .digitalProduct
                      .fileUrl && (
                      <a
                        href={
                          product
                            .digitalProduct
                            .fileUrl
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-white"
                      >
                        View File
                      </a>
                    )}

                  </div>

                </div>
              )}

            {/* NEW FILE */}

            {!digitalFile ? (
              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500 hover:bg-emerald-50">

                <Upload size={40} />

                <p className="mt-3 font-medium">
                  Upload New Digital File
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  PDF, Video, Audio, Ebook,
                  ZIP, Document, etc.
                </p>

                <input
                  hidden
                  type="file"
                  onChange={
                    handleDigitalFile
                  }
                />

              </label>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border bg-slate-50 p-5">

                <div className="flex items-center gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white">
                    {getFileIcon(
                      digitalFile
                    )}
                  </div>

                  <div>

                    <p className="font-semibold">
                      {
                        digitalFile.name
                      }
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {(
                        digitalFile.size /
                        1024 /
                        1024
                      ).toFixed(
                        2
                      )}{" "}
                      MB
                    </p>

                    <p className="mt-1 text-xs text-emerald-600">
                      New file will replace
                      the current file.
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={
                    removeDigitalFile
                  }
                  className="rounded-full bg-red-500 p-2 text-white hover:bg-red-600"
                >
                  <X size={18} />
                </button>

              </div>
            )}

          </div>
        )}

        {/* ================================================================ */}
        {/* DESCRIPTION                                                      */}
        {/* ================================================================ */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold">
            Description
          </h2>

          <div className="space-y-6">

            <Field label="Short Description">

              <textarea
                value={
                  form.shortDescription
                }
                onChange={(e) =>
                  updateField(
                    "shortDescription",
                    e.target.value
                  )
                }
                rows={3}
                className="input resize-none"
              />

            </Field>

            <Field label="Description">

              <RichTextEditor
                value={form.description || ""}
                onChange={(html) =>
                  updateField("description", html)
                }
                placeholder="Write your product description..."
              />

            </Field>

            <Field label="YouTube Product Video URL (optional)">
              <input
                type="url"
                value={form.youtubeVideoUrl || ""}
                onChange={(e) => updateField("youtubeVideoUrl", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=VIDEO_ID"
                className="input"
              />
              <p className="mt-2 text-xs text-slate-500">
                Supports standard YouTube, Shorts, and youtu.be links.
              </p>
            </Field>

          </div>

        </div>

        {/* ================================================================ */}
        {/* IMAGES                                                           */}
        {/* ================================================================ */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-2 text-xl font-bold">
            Product Images
          </h2>

          <p className="mb-6 text-sm text-slate-500">
            Uploading new images will replace the
            existing product images.
          </p>

          {/* EXISTING IMAGES */}

          {product.images &&
            product.images.length >
              0 && (
              <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">

                {product.images.map(
                  (image, index) => (
                    <div key={image.public_id || image.url || index} className="relative">
                      <img
                        src={image.url}
                        alt={product.name}
                        className="aspect-square w-full rounded-2xl object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        aria-label={`Remove image ${index + 1}`}
                        title="Remove image"
                        className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-1.5 text-white shadow-md transition hover:bg-red-700"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )
                )}

              </div>
            )}

          {/* NEW IMAGES */}

          <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500 hover:bg-emerald-50">

            <Upload size={32} />

            <p className="mt-2 font-medium">
              Select New Images
            </p>

            <p className="text-sm text-slate-500">
              PNG, JPG, WEBP
            </p>

            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              onChange={
                handleImages
              }
            />

          </label>

          {images.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {images.map((image, index) => (
                <div key={`${image.name}-${index}`} className="relative">
                  <img
                    src={URL.createObjectURL(image)}
                    alt={image.name || `New product image ${index + 1}`}
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeNewImage(index)}
                    aria-label={`Remove new image ${index + 1}`}
                    title="Remove image"
                    className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-1.5 text-white shadow-md transition hover:bg-red-700"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* ================================================================ */}
        {/* SETTINGS                                                         */}
        {/* ================================================================ */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold">
            Settings
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* STATUS */}

            <Field label="Status">

              <select
                value={
                  form.status
                }
                onChange={(e) =>
                  updateField(
                    "status",
                    e.target.value
                  )
                }
                className="input"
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

            </Field>

            {/* FEATURED */}

            <label className="flex items-center gap-3 rounded-xl border p-4">

              <input
                type="checkbox"
                checked={
                  form.featured
                }
                onChange={(e) =>
                  updateField(
                    "featured",
                    e.target.checked
                  )
                }
                className="h-5 w-5"
              />

              <div>

                <p className="font-semibold">
                  Featured Product
                </p>

                <p className="text-sm text-slate-500">
                  Show this product in featured sections.
                </p>

              </div>

            </label>

          </div>

        </div>

        {/* ================================================================ */}
        {/* ACTIONS                                                          */}
        {/* ================================================================ */}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <Link
            to={`/products/${product._id}`}
            className="flex items-center justify-center gap-2 rounded-xl border px-6 py-3 font-medium hover:bg-slate-50"
          >
            <X size={18} />

            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
          >

            <Save size={18} />

            {saving
              ? "Saving..."
              : "Save Changes"}

          </button>

        </div>

      </form>

    </div>
  );
};

/* ========================================================================== */
/* FIELD COMPONENT                                                            */
/* ========================================================================== */

const Field = ({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) => {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">

        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}

      </label>

      {children}

    </div>
  );
};

export default EditProduct;