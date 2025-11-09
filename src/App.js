import React, { useState, useContext } from "react";
import {
  Container,
  Typography,
  Grid,
  Drawer,
  IconButton,
  Badge,
  Paper,
  Box,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import FilterPanel from "./components/FilterPanel";
import Cart from "./components/Cart";
import { CartProvider, CartContext } from "./contexts/CartContext";
import SearchBar from "./components/SearchBar";

function CartButton({ onClick }) {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <IconButton color="primary" onClick={onClick}>
      <Badge badgeContent={totalItems} color="error">
        <ShoppingCartIcon />
      </Badge>
    </IconButton>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState(1000);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <CartProvider>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 4 }}>
          🛍️ E-Commerce Dashboard
        </Typography>

        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 3,
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            alignItems: "start",
            justifyContent: "space-between",
          }}>
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <SearchBar value={search} onChange={setSearch} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 200 }}>
            <FilterPanel
              category={category}
              price={price}
              setCategory={setCategory}
              setPrice={setPrice}
            />
          </Box>

          <CartButton onClick={() => setCartOpen(true)} />
        </Paper>

        <ProductList
          onSelectProduct={setSelected}
          search={search}
          category={category}
          price={price}
        />

        {selected && (
          <ProductDetail product={selected} onClose={() => setSelected(null)} />
        )}

        <Drawer
          anchor="right"
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          PaperProps={{ sx: { width: 350, p: 2 } }}>
          <Cart />
        </Drawer>
      </Container>
    </CartProvider>
  );
}
