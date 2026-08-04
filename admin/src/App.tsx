import { Routes, Route } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";
import AdminRoutes from "./routes/AdminRoutes";

const App = () => {
  return (
    <Routes>
      {/* Authentication Routes */}
      <Route
        path="/auth/*"
        element={<AdminRoutes />}
      />

      {/* Admin Panel */}
      <Route
        path="/*"
        element={<AppRoutes />}
      />
    </Routes>
  );
};

export default App;