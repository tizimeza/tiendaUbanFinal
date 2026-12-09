import { useState } from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import {
  FALLBACK_PRODUCT_IMAGE,
  formatPrice,
  getProductImage,
} from "../utils/products";

export default function ProductCard({ product }) {
  const [image, setImage] = useState(getProductImage(product));

  return (
    <Card className="product-card">
      <CardMedia
        component="img"
        image={image}
        alt={product.title}
        onError={() => setImage(FALLBACK_PRODUCT_IMAGE)}
        sx={{ height: 220, objectFit: "cover" }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography className="product-category" variant="overline">
          {product.category?.name || "Producto"}
        </Typography>
        <Typography variant="h6" component="h3" className="product-title">
          {product.title}
        </Typography>
        <Typography className="product-price" variant="subtitle1">
          {formatPrice(product.price)}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          component={RouterLink}
          to={`/producto/${product.id}`}
          variant="outlined"
          fullWidth
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}
