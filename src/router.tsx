import { createBrowserRouter } from "react-router-dom"
import App from "./App"
import { ProductDetail } from "./pages/ProductDetail"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/product/:id",
    element: <ProductDetail />,
  },
])
