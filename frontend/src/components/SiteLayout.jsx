import { Outlet } from "react-router-dom";
import useCategories from "../hooks/useCategories";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SiteLayout() {
  const categoriesState = useCategories();

  return (
    <>
      <SiteHeader
        categories={categoriesState.categories}
        categoriesLoading={categoriesState.loading}
        categoriesError={categoriesState.error}
        reloadCategories={categoriesState.reload}
      />
      <main className="page-content">
        <Outlet context={categoriesState} />
      </main>
      <SiteFooter />
    </>
  );
}
