import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("products/:id", "routes/product.tsx"),
  route("clothing", "routes/clothing.tsx"),
  route("electronics", "routes/electronics.tsx"),
  route("jewelery", "routes/jewelery.tsx"),
  route("login", "routes/login.tsx"),
  route("profile", "routes/profile.tsx"),
] satisfies RouteConfig;
