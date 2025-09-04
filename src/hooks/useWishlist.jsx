import { useState, useEffect } from "react";

export default function useWishlist()
{
    const [wishlist, setWishlist] = useState(() =>
    {
        const saved = localStorage.getItem("wishlist");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() =>
    {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    const toggleWishlist = (id) =>
    {
        setWishlist((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };
    return { wishlist, toggleWishlist };
}
