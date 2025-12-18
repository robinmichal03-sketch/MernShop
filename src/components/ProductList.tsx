import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import type { RootState } from "../app/store";
import shirtImg from "../assets/download.jfif";
import shoesImg from "../assets/download (1).jfif";
import hatImg from "../assets/download (2).jfif";
import hatImg1 from "../assets/download (3).jfif";
import hatImg2 from "../assets/download (4).jfif";

export default function ProductList() {
    const dispatch = useDispatch<any>();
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

    return (
        <div className="grid">
            {displayedProducts.map((p: any) => (
                <div className="card" key={p._id}>
                    <img src={p.image} alt={p.name} className="product-img" />
                    <h3>{p.name}</h3>
                    <p>${p.price}</p>
                    <button onClick={() => dispatch(addToCart(p))}>Add</button>
                </div>
            ))}
        </div>
    )
}