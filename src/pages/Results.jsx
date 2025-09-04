// src/pages/Results.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import useWishlist from "../hooks/useWishlist";
import "../styles/Results.css";

export default function Results({ answers })
{
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const { wishlist, toggleWishlist } = useWishlist();
    const PRODUCTS_PER_PAGE = 2;

    useEffect(() =>
    {
        // load products from localStorage first
        const storedProducts = JSON.parse(localStorage.getItem("filteredProducts") || "[]");

        if (storedProducts.length > 0)
        {
            setProducts(storedProducts);
            return; 
        }

        const storedAnswers = answers || JSON.parse(localStorage.getItem("quizAnswers") || "{}");
        if (!storedAnswers || Object.keys(storedAnswers).length === 0) return;

        const fetchProducts = async () =>
        {
            try
            {
                const { data } = await axios.get(
                    "https://jeval.com.au/collections/hair-care/products.json?page=1"
                );

                let items = data.products;

                const selectedAnswers = Object.values(storedAnswers);
                items = items.filter((p) =>
                {
                    const text = (p.title + " " + p.body_html + " " + p.tags).toLowerCase();
                    return selectedAnswers.some((ans) =>
                        text.includes(ans.toLowerCase())
                    );
                });

                items.sort((a, b) =>
                {
                    const aWish = wishlist.includes(a.id);
                    const bWish = wishlist.includes(b.id);
                    return aWish === bWish ? 0 : aWish ? -1 : 1;
                });

                setProducts(items);
                localStorage.setItem("filteredProducts", JSON.stringify(items));
            }
            catch (err)
            {
                console.error(err);
            }
        };

        fetchProducts();
    }, [answers, wishlist]);


    const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
    const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const currentProducts = products.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

    return (
        <div className="results-page">
            <div className="hero">
                <div className="hero-overlay">
                    <h1>Build your everyday self care routine.</h1>
                    <p>
                        Perfect for if you're looking for soft, nourished skin, our
                        moisturizing body washes are made with skin-natural nutrients that
                        work with your skin to replenish moisture. With a light formula, the
                        bubbly lather leaves your skin feeling cleansed and cared for. And
                        by choosing relaxing fragrances you can add a moment of calm to the
                        end of your day.
                    </p>
                    <button
                        className="retake-btn"
                        onClick={() => {
                            localStorage.removeItem("quizAnswers");
                            localStorage.removeItem("filteredProducts");
                            navigate("/");
                        }}
                    >
                        Retake the quiz
                    </button>
                </div>
            </div>

            <div className="recommendations">
                <div className="routine-card">
                    <h2>Daily routine</h2>
                    <p>
                        Perfect for if you’re looking for soft, nourished skin, our
                        moisturizing body washes are made with skin-natural nutrients that
                        work with your skin to replenish moisture. With a light formula, the
                        bubbly lather leaves your skin feeling cleansed and cared for. And
                        by choosing relaxing fragrances you can add a moment of calm to the
                        end of your day.
                    </p>
                </div>

                <div className="products-container">
                    {currentProducts.length === 0 ? (
                        <p>No matching products found.</p>
                    ) : (
                        currentProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onToggleWishlist={toggleWishlist}
                                isWishlisted={wishlist.includes(product.id)}
                            />
                        ))
                    )}

                    {products.length > PRODUCTS_PER_PAGE && (
                        <>
                            <div
                                className="prev-arrow"
                                onClick={() =>
                                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                                }
                            >
                                ←
                            </div>
                            <div
                                className="next-arrow"
                                onClick={() =>
                                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                                }
                            >
                                →
                            </div>
                        </>
                    )}
                </div>

                {totalPages > 1 && (
                    <div className="pagination-dots">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((dot) => (
                            <div
                                key={dot}
                                className={`dot ${dot === currentPage ? "active" : ""}`}
                                onClick={() => setCurrentPage(dot)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}




