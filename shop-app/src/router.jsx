import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout/MainLayout";
import HomePage from "./pages/HomePage/HomePage";
import ProductsPage from "./pages/products/ProductsPage";
import CategoriesPage from "./pages/categories/CategoriesPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import categoriesLoader from "./components/loaders/CategoriesLoader";
import CategoryPage from "./components/CategoryCard/CategoryPage";
import CategoryNewPage from "./pages/categories/CategoryNewPage";
import CategoryEdit from "./pages/categories/CategoryEditPage";
import { CategoryLoader } from "./components/loaders/CategoryLoader";
import ProductPage from "./components/ProductCard/ProductPage";
import { productsLoader } from "./components/loaders/ProductsLoader";
import { ProductLoader, ProductsLoader } from "./components/loaders/ProductLoader";
import ProductNewPage from "./pages/products/ProductNewPage";
import ProductEditPage from "./pages/products/ProductEditPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import {LoadingPage} from "./pages/LoadingPage/LoadingPage"
import { ProductEditLoader } from "./components/loaders/ProductLoader";


export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        ErrorBoundary: ErrorPage,
        HydrateFallback: LoadingPage,
        children: [
            { index: true, Component: HomePage },
            { path: '/categories', Component: CategoriesPage, loader: categoriesLoader, ErrorBoundary: ErrorPage },
            { path: '/categories/new', Component: CategoryNewPage, ErrorBoundary: ErrorPage },
            { path: '/categories/:id', Component: CategoryPage, loader: CategoryLoader, ErrorBoundary: ErrorPage},
            { path: '/categories/:id/edit', Component: CategoryEdit, loader: categoriesLoader, ErrorBoundary: ErrorPage },
            { path: '/products', Component: ProductsPage, loader: productsLoader, ErrorBoundary: ErrorPage},
            { path: '/products/new', Component: ProductNewPage, loader: categoriesLoader, ErrorBoundary: ErrorPage},
            { path: '/products/:id', Component: ProductPage, loader: ProductLoader, ErrorBoundary: ErrorPage},
            { path: '/products/:id/edit', Component: ProductEditPage, loader: ProductEditLoader, ErrorBoundary: ErrorPage},
            { path: '*', Component: NotFoundPage }
        ],

    }
])