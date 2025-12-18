import { useSelector } from "react-redux";
import type { RootState } from "../app/store";


export default function Cart() {
    const cart = useSelector((state: RootState) => state.cart);

    return (
        <div className="cart">
            <h2>Cart</h2>
            {cart.map((item) => (
                <p key={item._id}>{item.name} - ${item.price}</p>
            ))}
        </div>
    );
}