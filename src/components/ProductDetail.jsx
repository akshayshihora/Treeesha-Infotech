import React, { useContext } from "react";
import { Dialog, DialogContent, DialogTitle, DialogActions, Button, Typography, Box, Rating } from "@mui/material";
import { CartContext } from "../contexts/CartContext";

export default function ProductDetail({ product, onClose }) {
  const { addToCart } = useContext(CartContext);

  if (!product) return null;

  return (
    <Dialog open={Boolean(product)} onClose={onClose}>
      <DialogTitle>{product.title}</DialogTitle>
      <DialogContent>
        <Box
          component="img"
          src={product.image}
          alt={product.title}
          sx={{ width: "100%", maxHeight: 200, objectFit: "contain", mb: 2 }}
        />
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating value={product.rating?.rate || 0} readOnly precision={0.1} />
          <Typography variant="caption" sx={{ ml: 0.5 }}>
            ({product.rating?.count || 0})
          </Typography>
        </Box>
        <Typography>{product.description}</Typography>
        <Typography variant="h6">${product.price}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => { addToCart(product); onClose(); }} variant="contained">Add to cart</Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
