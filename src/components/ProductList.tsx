import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import type { RootState } from "../app/store";

export default function ProductList() {
    const dispatch = useDispatch<any>();
    const products = useSelector((state: RootState) => state.products.items);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="grid">
            {products.map((p: any) => (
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