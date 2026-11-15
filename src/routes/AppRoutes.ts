import { configureRoutes } from "./core/configureRoutes";
import { route } from "./core/route";

export const AppRoutes = configureRoutes({
  home: route("/"),
  imprint: route("/impressum"),
  privacyPolicy: route("/datenschutzerklaerung"),
  privacyPolicyPizzaDoughCalculator: route(
    "/datenschutzerklaerung-pizza-dough-calculator",
  ),
  privacyPolicyLetterToNumber: route("/datenschutzerklaerung-letter-to-number"),
  products: route("/products"),
});
