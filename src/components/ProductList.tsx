import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import type { RootState } from "../app/store";
import shirtImg from "../assets/shirt.svg";
import shoesImg from "../assets/shoes.svg";
import hatImg from "../assets/hat.svg";

export default function ProductList() {
    const dispatch = useDispatch<any>();
    const products = useSelector((state: RootState) => state.products.items);
    const exampleProducts: any[] = [
        { _id: 'ex1', name: 'Sample Shirt', price: 29.99, image: shirtImg },
        { _id: 'ex2', name: 'Sample Shoes', price: 59.99, image: shoesImg },
        { _id: 'ex3', name: 'Sample Hat', price: 19.99, image: hatImg },
    ];

    const displayedProducts = (products && products.length > 0) ? products : exampleProducts;
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="grid">
            {displayedProducts.map((p: any) => (
                <div className="card" key={p._id}>
                    <img src={p.image} />
                    <h3>{p.name}</h3>
                    <p>${p.price}</p>
                    <button onClick={() => dispatch(addToCart(p))}>Add</button>
                </div>
            ))}
        </div>
    )
}