import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrementStock,fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import ProductModal from "./ProductModal";
import type { RootState } from "../app/store";
import "./ProductList.css";
function ProductList() {
    const dispatch = useDispatch<any>();
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const products = useSelector((state: RootState) => state.products.items);
    console.log(products,"pppp");

    useEffect(() => {
        dispatch(fetchProducts());
        
    }, []);

  const displayedProducts = products && products.length > 0 ? products : products;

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
export default ProductList;
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchProducts } from "../features/products/productSlice";
// import type{ RootState, AppDispatch } from "../app/store";
// import ProductModal from "./ProductModal";

// const ProductList = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const products = useSelector((s: RootState) => s.products.items);
//   const [selectedId, setSelectedId] = useState<string | null>(null);

//   useEffect(() => {
//     dispatch(fetchProducts());
//   }, []);

//   const selected = products.find(p => p._id === selectedId) || null;

//   return (
//     <>
//       <div className="grid">
//         {products.map(p => (
//           <div
//             key={p._id}
//             className="card"
//             onClick={() => setSelectedId(p._id)}
//           >
//             <h3>{p.name}</h3>
//             <p>Stock: {p.stock}</p>
//           </div>
//         ))}
//       </div>

//       {selected && (
//         <ProductModal
//           product={selected}
//           onClose={() => setSelectedId(null)}
//         />
//       )}
//     </>
//   );
// };

// export default ProductList;
