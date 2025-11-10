import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import { CheckoutPage } from "./pages/CheckoutPage.jsx";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
    </BrowserRouter>
  );
}
