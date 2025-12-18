import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, decrementStock } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import ProductModal from "./ProductModal";
import type { RootState } from "../app/store";
import shirtImg from "../assets/download.jfif";
import shoesImg from "../assets/download (1).jfif";
import hatImg from "../assets/download (2).jfif";
import hatImg1 from "../assets/download (3).jfif";
import hatImg2 from "../assets/download (4).jfif";

export default function ProductList() {
    const dispatch = useDispatch<any>();
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const products = useSelector((state: RootState) => state.products.items);
    const exampleProducts: any[] = [
        { _id: 'ex1', name: 'Sample Shirt', price: 29.99, image: shirtImg },
        { _id: 'ex2', name: 'Sample Shoes', price: 59.99, image: shoesImg },
        { _id: 'ex3', name: 'Sample Hat', price: 19.99, image: hatImg },
        { _id: 'ex3', name: 'Sample Hat', price: 19.99, image: hatImg1 },
        { _id: 'ex3', name: 'Sample Hat', price: 19.99, image: hatImg2 },
    ];

    const displayedProducts = (products && products.length > 0) ? products : exampleProducts;
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleOpen = (p: any) => setSelectedProduct(p);
    const handleClose = () => setSelectedProduct(null);
    const handleAddFromModal = (p: any, qty: number) => {
        const payload = { _id: p._id, name: p.name, price: p.price, qty };
        dispatch(addToCart(payload));
        dispatch(decrementStock({ id: p._id, qty }));
    };

    return (
        <>
            <div className="grid">
                {displayedProducts.map((p: any) => (
                    <div className="card" key={p._id} onClick={() => handleOpen(p)} style={{ cursor: "pointer" }}>
                        <img src={p.image} alt={p.name} className="product-img" />
                        <h3>{p.name}</h3>
                        <p>${p.price}</p>
                        <button onClick={(e) => { e.stopPropagation(); dispatch(addToCart({ _id: p._id, name: p.name, price: p.price, qty: 1 })); dispatch(decrementStock({ id: p._id, qty: 1 })); }}>Add</button>
                    </div>
                ))}
            </div>

            {selectedProduct && (
                <ProductModal product={selectedProduct} onClose={handleClose} onAdd={handleAddFromModal} />
            )}
        </>
    )
}