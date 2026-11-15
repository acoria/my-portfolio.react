import { createBrowserRouter } from "react-router-dom";
import { ErrorPage } from "../pages/ErrorPage";
import { ImprintPage } from "../pages/ImprintPage";
import { Page } from "../pages/Page";
import { PrivacyPolicyPage } from "../pages/PrivacyPolicyPage";
import { PrivacyPolicyPageLetterToNumber } from "../pages/PrivacyPolicyPageLetterToNumber";
import { PrivacyPolicyPagePizzaDoughCalculator } from "../pages/PrivacyPolicyPagePizzaDoughCalculator";
import { ProductsPage } from "../products/ProductsPage";
import { AppRoutes } from "./AppRoutes";

export const AppRouter = createBrowserRouter([
  { path: AppRoutes.home.origin, element: <Page /> },
  { path: AppRoutes.imprint.origin, element: <ImprintPage /> },
  { path: AppRoutes.privacyPolicy.origin, element: <PrivacyPolicyPage /> },
  { path: AppRoutes.privacyPolicyPizzaDoughCalculator.origin, element: <PrivacyPolicyPagePizzaDoughCalculator /> },
  { path: AppRoutes.privacyPolicyLetterToNumber.origin, element: <PrivacyPolicyPageLetterToNumber /> },
  { path: AppRoutes.products.origin, element: <ProductsPage /> },
  // { path: "/products/*", element: <ProductsPage /> },
  {path: "*", element: <ErrorPage />},
]);
