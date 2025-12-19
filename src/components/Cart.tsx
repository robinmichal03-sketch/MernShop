
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import type { RootState } from "../app/store";
import { setQty, removeFromCart } from "../features/cart/cartSlice";
import { reserveStock, releaseStock, fetchProducts } from "../features/products/productSlice";

export default function Cart() {
  const dispatch = useDispatch<any>();
  const cart = useSelector((state: RootState) => state.cart as any[]);
  const [cartErrors, setCartErrors] = useState<Record<string, string>>({});

  const totalQuantity = cart.reduce((s, it) => s + (it.qty || 0), 0);

  const changeQty = async (id: string, delta: number) => {
    const item = cart.find((c) => c._id === id);
    if (!item) return;
    const newQty = Math.max(0, (item.qty || 0) + delta);
    const diff = newQty - (item.qty || 0);
    if (diff === 0) return;

    try {
      if (diff > 0) {
        await dispatch(reserveStock({ id, qty: diff })).unwrap();
      } else {
        await dispatch(releaseStock({ id, qty: -diff })).unwrap();
      }
      dispatch(setQty({ id, qty: newQty }));
    } catch (err) {
      setCartErrors((s) => ({ ...s, [id]: (err && (err as any).message) || String(err) }));
      dispatch(fetchProducts());
      setTimeout(() => setCartErrors((s) => { const c = { ...s }; delete c[id]; return c; }), 3000);
    }
  };

  const remove = async (id: string) => {
    const item = cart.find((c) => c._id === id);
    if (!item) return;
    try {
      await dispatch(releaseStock({ id, qty: item.qty || 0 })).unwrap();
      dispatch(removeFromCart({id}));
    } catch (err) {
      setCartErrors((s) => ({ ...s, [id]: (err && (err as any).message) || String(err) }));
      dispatch(fetchProducts());
      setTimeout(() => setCartErrors((s) => { const c = { ...s }; delete c[id]; return c; }), 3000);
    }
  };

  return (
    <div className="cart">
      <h2>Cart ({totalQuantity})</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map((item) => (
        <div key={item._id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div>{item.name}</div>
            <div>${(item.price || 0).toFixed(2)}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => changeQty(item._id, -1)}>-</button>
            <div>{item.qty}</div>
            <button onClick={() => changeQty(item._id, 1)}>+</button>
            <button onClick={() => remove(item._id)} style={{ marginLeft: 8 }}>
              Remove
            </button>
          </div>
          {cartErrors[item._id] && <div style={{ color: '#b00020' }}>{cartErrors[item._id]}</div>}
        </div>
      ))}
    </div>
  );
}


// import { useSelector } from "react-redux";
// import type { RootState } from "../app/store";

// const Cart = () => {
//   const items = useSelector((s: RootState) => s.cart.items);

//   return (
//     <div>
//       <h3>Cart</h3>
//       {items.map((i, idx) => (
//         <p key={idx}>
//           {i.productId} × {i.quantity}
//         </p>
//       ))}
//     </div>
//   );
// };

// export default Cart;
