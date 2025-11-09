import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActionArea,
  Box,
  Rating,
} from "@mui/material";

export default function ProductCard({ product, onSelect }) {
  return (
    <Card
      onClick={onSelect}
      sx={{
        width: 260,
        height: 450,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 3,
        boxShadow: 3,
        overflow: "hidden",
        backgroundColor: "#fff",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 8,
        },
      }}
    >
      <CardActionArea
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            backgroundColor: "#f5f7fa",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 220,
            p: 2,
          }}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{
              objectFit: "contain",
              maxHeight: 200,
              transition: "transform 0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          />
        </Box>

        <CardContent
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
            p: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={600}
            color="text.primary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              minHeight: 48,
            }}
          >
            {product.title}
          </Typography>

          <Typography
            variant="h6"
            color="primary"
            sx={{ mt: 1, fontWeight: "bold" }}
          >
            ${product.price.toFixed(2)}
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: 1,
              color: "text.secondary",
            }}
          >
            <Rating
              value={product.rating?.rate || 0}
              readOnly
              precision={0.1}
              size="small"
            />
            <Typography variant="caption" sx={{ ml: 0.5 }}>
              ({product.rating?.count || 0})
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
