import React, { useState } from "react";
import { addToCart } from "../features/products/productSlice";
import { useDispatch } from "react-redux";
import "./ProductModal.css";
type Props = {
  product: any;
  onClose: () => void;
  onAdd: (product: any, qty: number) => void;
};

export default function ProductModal({ product, onClose }: Props) {
  const dispatch = useDispatch<any>();
  const originalStock = product?.countInStock ?? product?.stock;
  const isStockProvided = (product && (product.countInStock !== undefined || product.stock !== undefined));
  const [qty, setQty] = useState<number>(originalStock > 0 ? 1 : 0);
  const previewStock = Math.max(originalStock - qty, 0);

  const FILLER_DESC = "This product features quality materials and reliable construction.";
  const rawDesc = product?.description ?? product?.shortDescription ?? "";
  const description = rawDesc && rawDesc.length >= 50
    ? rawDesc
    : (rawDesc ? `${rawDesc} ${FILLER_DESC}` : `${FILLER_DESC}`);

  const handleQtyChange = (value: number) => {
    const safeQty = Math.max(1, Math.min(originalStock, value));
    setQty(safeQty);
  };
  const handleAdd = async () => {
    if (qty < 1) return;

    try {
      await dispatch(
        addToCart({
          productId: product._id,
          quantity: qty
        })
      ).unwrap();

      onClose();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const overlayStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  };

  const modalStyle: React.CSSProperties = {
    background: "#fff",
    borderRadius: 8,
    width: 520,
    maxWidth: "95%",
    padding: 20,
    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
  };

  const imgStyle: React.CSSProperties = {
    width: 180,
    height: 180,
    objectFit: "cover",
    borderRadius: 6,
    marginRight: 16,
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", gap: 12 }}>
          <img src={product.image} alt={product.name} style={imgStyle} />
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: "0 0 8px" }}>{product.name}</h2>
            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>${product.price}</p>
            <p style={{ margin: "0 0 8px", color: "#444" }}>
              {description}
            </p>
            <p style={{ margin: "0 0 12px" }}>
              <strong>Stock:</strong> {previewStock > 0 ? `${previewStock} available` : `Out of stock (0 available)`}
              {!isStockProvided && (
                <span style={{ marginLeft: 8, fontStyle: "italic", color: "#666" }} />
              )}
            </p>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                Quantity:
                <input
                  type="number"
                  min={1}
                  max={originalStock}
                  value={qty}
                  onChange={(e) => handleQtyChange(Number(e.target.value))}
                  style={{ width: 72, padding: 6 }}
                  disabled={originalStock <= 0}
                />
              </label>

              <button
                onClick={handleAdd}
                disabled={previewStock <= 0}
                style={{ padding: "8px 12px", cursor: previewStock > 0 ? "pointer" : "not-allowed" }}
              >
                Add to Cart
              </button>

              <button onClick={onClose} style={{ marginLeft: "auto", padding: "6px 10px" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// import { useState } from "react";
// import type { Product } from "../types/product";
// import { useDispatch } from "react-redux";
// import type { AppDispatch } from "../app/store";
// import { addToCart } from "../features/products/productSlice";

// interface Props {
//   product: Product;
//   onClose: () => void;
// }

// const ProductModal = ({ product, onClose }: Props) => {
//   const dispatch = useDispatch<AppDispatch>();
//   const [quantity, setQuantity] = useState(1);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = Math.max(
//       1,
//       Math.min(product.stock, Number(e.target.value))
//     );
//     setQuantity(value);
//   };

//   const handleAdd = async () => {
//     try {
//       await dispatch(
//         addToCart({ productId: product._id, quantity })
//       ).unwrap();
//       onClose();
//     } catch (err: any) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div className="modal">
//       <h2>{product.name}</h2>
//       <p>Available: {product.stock}</p>

//       <input
//         type="number"
//         min={1}
//         max={product.stock}
//         value={quantity}
//         onChange={handleChange}
//       />

//       <p>Remaining: {product.stock - quantity}</p>

//       <button
//         disabled={quantity > product.stock}
//         onClick={handleAdd}
//       >
//         Add to Cart
//       </button>

//       <button onClick={onClose}>Close</button>
//     </div>
//   );
// };

// export default ProductModal;
