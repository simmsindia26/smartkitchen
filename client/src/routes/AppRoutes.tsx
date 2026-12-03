import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";
import AuthLayout from "../layout/AuthLayout";

import HomePage from "../pages/HomePage";
import ShopPage from "../pages/Shop";
import ProductPage from "../pages/Product";
import CartPage from "../pages/Cart";
import CheckoutPage from "../pages/Checkout";
import FestivalsPage from "../pages/Festivals";
import FestivalPage from "../pages/Festival";
import EventsPage from "../pages/Events";
import EventPage from "../pages/Event";
import BlogsPage from "../pages/Blogs";
import BlogPage from "../pages/Blog";
import AboutPage from "../pages/About";
import ContactPage from "../pages/Contact";
import ProfilePage from "../pages/Profile";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/Register";
import ProfileDashboard from "../pages/ProfileDashboard";
import MyOrders from "../pages/MyOrders";
import OrderDetails from "../pages/OrderDetails";
import Addresses from "../pages/Addresses";
import OurStory from "../pages/OurStory";
import NotFoundPage from "../pages/NotFound";
import ShippingPolicy from "../pages/ShippingPolicy";
import TermsConditions from "../pages/TermsConditions";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import FAQ from "../pages/FAQ";
import RefundPolicy from "../pages/RefundPolicy";
import DigitalProducts from "../pages/DigitalProducts";
import DigitalDownloads from "../pages/DigitalDownloads";
import PaymentPage from "../pages/PaymentPage";
import ScrollToTop from "../components/common/ScrollToTop";
import BookService from "../pages/BookService";
import MyServices from "../pages/MyServices";

const AppRoutes = () => {
  return (
    <BrowserRouter>
     <ScrollToTop />
      <Routes>

        {/* Website */}
        <Route element={<MainLayout />}>

          <Route path="/" element={<HomePage />} />

          <Route path="/shop" element={<ShopPage />} />

          <Route path="/product/:slug" element={<ProductPage />} />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/checkout" element={<CheckoutPage />} />

          <Route path="/festivals" element={<FestivalsPage />} />

          <Route path="/festivals/:slug" element={<FestivalPage />} />

          <Route path="/events" element={<EventsPage />} />

          <Route path="/events/:slug" element={<EventPage />} />

          <Route path="/blogs" element={<BlogsPage />} />

          <Route path="/blogs/:slug" element={<BlogPage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/profile" element={<ProfilePage />} />
          <Route
  path="/digital-products"
  element={<DigitalProducts />}
/>
<Route
  path="/profile/digital-products"
  element={<DigitalDownloads />}
/>
<Route
  path="/payment/:orderId"
  element={<PaymentPage />}
/>

<Route
  path="/book-service"
  element={<BookService />}
/>

<Route
  path="/my-services"
  element={<MyServices />}
/>
          
          <Route path="/ourstory" element={<OurStory />}/>

          <Route path="/refund-policy" element={<RefundPolicy />} />

<Route
  path="/shipping-policy"
  element={<ShippingPolicy />}
/>

<Route
  path="/terms-conditions"
  element={<TermsConditions />}
/>

<Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>

<Route
  path="/faq"
  element={<FAQ />}
/>

 <Route
              path="/profile"
              element={<ProfileDashboard />}
            />

            <Route
              path="/profile/orders"
              element={<MyOrders />}
            />

            <Route
              path="/profile/orders/:id"
              element={<OrderDetails />}
            />
 <Route
              path="/profile/addresses"
              element={<Addresses />}
            />

        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;