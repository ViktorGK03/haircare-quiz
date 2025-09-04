// src/components/ProductCard.jsx
import { useState, useEffect } from "react";
import "../styles/ProductCard.css";

export default function ProductCard({ product, onToggleWishlist, isWishlisted })
{
    const imageUrl = product.images?.[0]?.src;

    return (
        <div className={`product-card ${isWishlisted ? "wishlisted" : ""}`}>
            <button
                className="wishlist-button"
                onClick={() => onToggleWishlist(product.id)}
            >
                {isWishlisted ? "❤️" : "🤍"}
            </button>
            <div className="product-image">
                <img src={imageUrl} alt={product.title} />
            </div>
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">
                ${parseFloat(product.variants[0]?.price).toFixed(2)}
            </p>
        </div>
    );
}



