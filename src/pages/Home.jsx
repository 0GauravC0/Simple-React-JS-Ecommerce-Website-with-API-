import { getProducts} from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import {useContext} from "react";
import {AuthContext} from "../context/AuthContext.jsx";


function Home() {
    const Products = getProducts();
    return (
        <div className={'page'}>
             <div className={'home-hero'}>
                 <h1 className={'home-title'}>Welcome to ShopHub22</h1>
                 <p className={'home-subtitle'}>Discover amazing products at great prices</p>
             </div>
             <div className={'container'}>
                 <h2 className={'page-title'}>Our Products</h2>
                 <div className={'product-grid'}>
                     {Products.map((p)=>(
                         <ProductCard key={p.id} product={p}/>
                     ))}
                 </div>
             </div>
        </div>
    );
}

export default Home;