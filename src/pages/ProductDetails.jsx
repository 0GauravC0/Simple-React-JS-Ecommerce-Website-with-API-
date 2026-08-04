import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getProductById} from "../data/products.js";
import {useNavigate} from "react-router-dom";

function ProductDetails() {
    const {id} = useParams();
    const [product,setProduct] = useState({});
    const navigate = useNavigate();

    useEffect(()=>{
       const foundProduct = getProductById(id);
       if(!foundProduct){
           navigate('/');
          return;
       }
        setProduct(foundProduct);
    },[id]);

    if(!product){
        return <h1>Loading...</h1>
    }

    return (
        <div className={'page'}>
           <div className={'container'}>
               <div className={'product-detail'}>
                   <div className={'product-detail-image'}>
                       <img src={product.image} alt={product.name}/>
                   </div>
                   <div className={'product-detail-content'}>
                        <h1 className={'product-detail-name'}>{product.name}</h1>
                       <p className={'product-detail-price'}>₹{Math.round(product.price)}</p>
                       <p className={'product-detail-description'}>{product.description}</p>
                       <button className={'btn btn-primary'}>Add to Cart</button>
                   </div>
               </div>
           </div>
        </div>
    );
}

export default ProductDetails;