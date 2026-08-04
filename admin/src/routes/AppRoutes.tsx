import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import AdminLayout from "../layout/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

/* Products */
import Products from "../pages/products/Products";
import AddProduct from "../pages/products/AddProduct";
import EditProduct from "../pages/products/EditProduct";

/* Categories */
import Categories from "../pages/categories/Categories";

/* Brands */
import Brands from "../pages/brands/Brands";

/* Collections */
import Collections from "../pages/collections/Collections";
import AddCategory from "../pages/categories/AddCategory";
/* Festivals */
import Festivals from "../pages/festivals/Festivals";
import AddFestival from "../pages/festivals/AddFestival";
import EditFestival from "../pages/festivals/EditFestival";
/* Events */
import Events from "../pages/events/Events";
import AddEvent from "../pages/events/AddEvent";
import EventDetails from "../pages/events/EventDetails";
import EditEvent from "../pages/events/EditEvent";

/* Blogs */
import Blogs from "../pages/blogs/Blogs";
import AddBlog from "../pages/blogs/AddBlog";
import EditBlog from "../pages/blogs/EditBlog";


/* Blog Categories */
import BlogCategories from "../pages/blog-categories/BlogCategories";

/* FAQs */
import FAQs from "../pages/faqs/Faqs";

/* Testimonials */
import Testimonials from "../pages/testimonials/Testimonials";

/* Orders */
import Orders from "../pages/orders/Orders";
import OrderDetails from "../pages/orders/OrderDetails";
import Invoice from "../pages/orders/Invoice";
import PrintInvoice from "../pages/orders/PrintInvoice";

/* Customers */
import Customers from "../pages/customers/Customers";
import CustomerDetails from "../pages/customers/CustomerDetails";

/* Reviews */
import Reviews from "../pages/reviews/Reviews";
import ReviewDetails from "../pages/reviews/ReviewDetails";

/* Inventory */
import Inventory from "../pages/inventory/Inventory";
import ManageInventory from "../pages/inventory/ManageInventory";

import HeroSlides from "../pages/hero/HeroSlides";
import AddHeroSlide from "../pages/hero/AddHeroSlide";
import EditHeroSlide from "../pages/hero/EditHeroSlide";
/* Returns */
import Returns from "../pages/returns/Returns";
import ReturnDetails from "../pages/returns/ReturnDetails";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Products */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/add" element={<AddProduct />} />
          <Route path="/products/edit/:id" element={<EditProduct />} />

          {/* Categories */}
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/add" element={<AddCategory />} />

          {/* Brands */}
          <Route path="/brands" element={<Brands />} />

          {/* Collections */}
          <Route path="/collections" element={<Collections />} />

          {/* Festivals */}
          <Route path="/festivals" element={<Festivals />} />
          <Route path="/festivals/add" element={<AddFestival />} />
          <Route path="/festivals/edit/:id" element={<EditFestival />} />


          {/* Events */}
          <Route path="/events" element={<Events />} />
          <Route path="/events/add" element={<AddEvent />} />
          <Route path="/events/edit/:id" element={<EditEvent />} />
          <Route path="/events/:id" element={<EventDetails />} />

          {/* Blogs */}
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/add" element={<AddBlog />} />
          <Route path="/blogs/edit/:id" element={<EditBlog />} />

          {/* Blog Categories */}
          <Route path="/blog-categories" element={<BlogCategories />} />

          {/* FAQs */}
          <Route path="/faqs" element={<FAQs />} />

          {/* Testimonials */}
          <Route path="/testimonials" element={<Testimonials />} />

          {/* Orders */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/orders/invoice/:id" element={<Invoice />} />
          <Route path="/orders/:id/print" element={<PrintInvoice />} />

          {/* Customers */}
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id" element={<CustomerDetails />} />

          {/* Reviews */}
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/:id" element={<ReviewDetails />} />

          {/* Inventory */}
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/inventory/:id" element={<ManageInventory />} />

          <Route
  path="/hero"
  element={<HeroSlides />}
/>

<Route
  path="/hero/add"
  element={<AddHeroSlide />}
/>

<Route
  path="/hero/edit/:id"
  element={<EditHeroSlide />}
/>

          {/* Returns */}
          <Route path="/returns" element={<Returns />} />
          <Route path="/returns/:id" element={<ReturnDetails />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
};

export default AppRoutes;