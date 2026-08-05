import './App.css'
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import Navbar from "./components/Navbar.jsx";
import AuthProvider from "./context/AuthContext.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import CartProvider from './context/CartContext.jsx';

function App() {
  return (
     <AuthProvider>
        <CartProvider>
               <div className='app'>
             <Navbar/>
             <Routes>
                 <Route path='/' element={<Home/>}/>
                 <Route path='/auth' element={<AuthPage/>}/>
                 <Route path='/checkout' element={<CheckoutPage/>}/>
                 <Route path='/about' element={<AboutUsPage/>}/>
                 <Route path='/product-details/:id' element={<ProductDetails/>}/>
             </Routes>
         </div>
        </CartProvider>
     </AuthProvider>
  );
}

export default App;
