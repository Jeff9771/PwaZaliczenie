// Konfiguracja routingu dla aplikacji
// TODO: moze w przyszlosci dodac lazy loading dla lepszej wydajnosci?
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { Home } from "./components/pages/Home";
import { Products } from "./components/pages/Products";
import { Contact } from "./components/pages/Contact";

// Glowne routy aplikacji
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home }, // strona glowna
      { path: "produkty", Component: Products }, // sklep
      { path: "kontakt", Component: Contact }, // formularz kontaktowy
    ],
  },
]);
