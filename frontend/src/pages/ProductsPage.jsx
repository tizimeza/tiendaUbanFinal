import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Container,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useOutletContext, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { EmptyMessage, ErrorMessage, LoadingMessage } from "../components/Feedback";
import useProducts from "../hooks/useProducts";

const PAGE_SIZE = 12;

export default function ProductsPage() {
  const { products, loading, error, reload } = useProducts();
  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
    reload: reloadCategories,
  } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const selectedCategory = searchParams.get("categoria") || "all";

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("es");
    return products.filter((product) => {
      const matchesName = product.title.toLocaleLowerCase("es").includes(normalizedSearch);
      const matchesCategory =
        selectedCategory === "all" || String(product.category?.id) === selectedCategory;
      return matchesName && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory]);

  const pageCount = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const visibleProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const changeCategory = (event) => {
    setPage(1);
    const nextParams = new URLSearchParams(searchParams);
    if (event.target.value === "all") {
      nextParams.delete("categoria");
    } else {
      nextParams.set("categoria", event.target.value);
    }
    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearch("");
    setPage(1);
    setSearchParams({});
  };

  return (
    <Container maxWidth="lg" className="section-container">
      <Typography className="eyebrow">EL CATÁLOGO COMPLETO</Typography>
      <Typography component="h1" variant="h3" className="page-title">
        Todos los productos
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Buscá por nombre o explorá por categoría. Precios de referencia en pesos argentinos.
      </Typography>

      <Stack className="catalog-controls" direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          fullWidth
          label="Buscar productos"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          type="search"
          slotProps={{
            input: {
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="Limpiar búsqueda"
                    edge="end"
                    onClick={() => {
                      setSearch("");
                      setPage(1);
                    }}
                  >
                    ×
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />
        <FormControl sx={{ minWidth: { sm: 240 } }}>
          <InputLabel id="category-filter-label">Categoría</InputLabel>
          <Select
            labelId="category-filter-label"
            value={selectedCategory}
            label="Categoría"
            onChange={changeCategory}
            disabled={categoriesLoading || Boolean(categoriesError)}
          >
            <MenuItem value="all">Todas las categorías</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category.id} value={String(category.id)}>
                {category.name}
              </MenuItem>
            ))}
          </Select>
          {categoriesLoading && <FormHelperText>Cargando categorías...</FormHelperText>}
        </FormControl>
      </Stack>

      {categoriesError && (
        <Alert severity="warning" action={
          <button className="inline-retry" type="button" onClick={reloadCategories}>
            Reintentar
          </button>
        }>
          No se pudieron cargar las categorías: {categoriesError}
        </Alert>
      )}

      {loading && <LoadingMessage message="Cargando productos..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && filteredProducts.length === 0 && (
        <EmptyMessage
          title="No encontramos productos"
          action={
            search || selectedCategory !== "all" ? (
              <Button onClick={clearFilters}>Limpiar búsqueda y filtros</Button>
            ) : undefined
          }
        >
          Probá otra búsqueda o seleccioná una categoría diferente.
        </EmptyMessage>
      )}
      {!loading && !error && visibleProducts.length > 0 && (
        <>
          <Typography className="results-count" aria-live="polite">
            {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
          </Typography>
          <Grid container spacing={3}>
            {visibleProducts.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
          {pageCount > 1 && (
            <Stack sx={{ mt: 5, alignItems: "center" }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_event, nextPage) => setPage(nextPage)}
                color="primary"
                aria-label="Paginación de productos"
                getItemAriaLabel={(type, pageNumber, selected) => {
                  if (type === "page") {
                    return selected
                      ? `Página actual ${pageNumber}`
                      : `Ir a la página ${pageNumber}`;
                  }
                  if (type === "previous") return "Página anterior";
                  if (type === "next") return "Página siguiente";
                  if (type === "first") return "Primera página";
                  return "Última página";
                }}
              />
            </Stack>
          )}
        </>
      )}
    </Container>
  );
}
