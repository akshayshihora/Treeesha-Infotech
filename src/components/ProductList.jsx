import React, { useEffect, useState } from "react";
import {
  Grid,
  CircularProgress,
  Alert,
  Typography,
  Box,
  Fade,
} from "@mui/material";
import ProductCard from "./ProductCard";

export default function ProductList({
onSelectProduct,
  search = "",
  category = "all",
  price = 1000,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("data",data);
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  const filtered = products
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.price <= price);

  if (loading)
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <CircularProgress size={60} />
      </Box>
    );

  if (error)
    return (
      <Alert severity="error" sx={{ my: 3, mx: "auto", maxWidth: 400 }}>
        {error}
      </Alert>
    );

  if (!filtered.length)
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" color="text.secondary">
          No products found.
        </Typography>
      </Box>
    );

  return (
    <Fade in>
      <Grid
        container
        spacing={3}
        sx={{
          pt: 2,
          justifyContent: "center",
        }}
      >
        {filtered.map((product) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={product.id}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <ProductCard
              product={product}
              onSelect={() => onSelectProduct(product)} // pass click handler
            />
          </Grid>
        ))}
      </Grid>
    </Fade>
  );
}
