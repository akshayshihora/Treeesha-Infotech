import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { Box, Typography, IconButton, List, ListItem, ListItemText, TextField, Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useContext(CartContext);
  if (!cart.length) return <Box sx={{ p: 2 }}>Cart is empty</Box>;

  return (
    <Box sx={{ p: 2, width: 300 }}>
      <Typography variant="h6">Shopping Cart</Typography>
      <List>
        {cart.map(item => (
          <ListItem key={item.id} secondaryAction={
            <IconButton edge="end" onClick={() => removeFromCart(item.id)}>
              <DeleteIcon />
            </IconButton>
          }>
            <ListItemText
              primary={`${item.title} ($${item.price})`}
              secondary={
                <>
                  Qty:
                  <TextField
                    type="number"
                    size="small"
                    value={item.qty}
                    onChange={e => updateQty(item.id, +e.target.value)}
                    inputProps={{ min: 1, style: { width: 40 } }}
                    sx={{ ml: 1 }}
                  />
                </>
              }
            />
          </ListItem>
        ))}
      </List>
      <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
    </Box>
  );
}
