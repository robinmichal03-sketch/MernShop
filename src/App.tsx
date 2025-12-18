import ProductList from "./components/ProductList";
import Cart from "./components/Cart";


export default function App() {
return (
<div className="container">
<h1>Small Shop</h1>
<Cart />
<ProductList />
</div>
);
}