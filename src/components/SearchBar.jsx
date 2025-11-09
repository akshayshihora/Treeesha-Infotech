import React from "react";
import { TextField, Box } from "@mui/material";

export default function SearchBar({ value, onChange }) {
  return (
    
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        label="Search products"
        value={value}
        onChange={e => onChange(e.target.value)}
        variant="outlined"
      />
    </Box>
  );
}
