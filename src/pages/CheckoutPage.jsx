import {useCart} from "../context/CartContext";

function CheckoutPage() {
    const {
        getCartItemsWithProducts,
        updateQuantity,
        removeFromCart,
        getCartTotal,
        clearCart,
    } = useCart();

    const cartItems = getCartItemsWithProducts();
    const total = getCartTotal();

    function placeOrder () {
        alert("Order has been placed Sucessfully");
        clearCart(null);
    }

    return (
      <div className="page">
        <div className="container">
          <h1 className="page-title">Lets Checkout your order </h1>
          <div className="checkout-container">
            <div className="checkout-items">
              <h2 className="checkout-section-title">Order Summery</h2>
              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <div className="checkout-item-content">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="checkout-item-image"
                    />
                    <div className="checout-item-details">
                      <h3 className="checkout-item-name">
                        {item.product.name}
                      </h3>
                      <p className="checkout-item-price">
                       ₹{Math.round(item.product.price)} each
                      </p>
                    </div>
                  </div>
                  <div className="checkout-item-controls">
                    <div className="quantity-controls">
                      <button className="quantity-btn" onClick={()=> updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button className="quantity-btn"
                      onClick={()=> updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <p className="checkout-item-total">
                      ₹{(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button className="btn btn-secondary btn-small"
                     onClick={()=> removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="checkout-summary">
                <h2 className="checkout-section-title">Total:</h2>
                <div className="checkout-total">
                <p className="checkout-total-label">Subtotal:</p>
                <p>${total.toFixed(2)}</p>
                </div>
                <div className="checkout-total">
                    <p className="checkout-total-label">Total:</p>
                    <p className="checkout-total-value checkout-total-final">
                        {total.toFixed(2)}
                    </p>
                </div>
                <button className="btn btn-primary btn-large btn-block"
                onClick={placeOrder}>Place Order</button>
            </div>
          </div>
        </div>
      </div>
    );
}

export default CheckoutPage;