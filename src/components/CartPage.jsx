import { Link } from "react-router-dom";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function CartPage() {
  const [cart, setCart] = useLocalStorage("lens-cart", []);
  const [savedItems, setSavedItems] = useLocalStorage(
    "lens-saved-items",
    []
  );

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: (item.quantity || 1) + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, (item.quantity || 1) - 1),
            }
          : item
      )
    );
  };

  const saveForLater = (product) => {
    setSavedItems((prev) => [...prev, product]);
    removeItem(product.id);
  };
const removeSavedItem = (id) => {
  setSavedItems(
    savedItems.filter((item) => item.id !== id)
  );
};

const moveToCart = (product) => {

  setCart([
    ...cart,
    {
      ...product,
      quantity: product.quantity || 1,
    },
  ]);

  removeSavedItem(product.id);

}; 
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const shipping = subtotal > 0 ? 0 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const checkout = () => {
    alert("🎉 Order placed successfully!");
    setCart([]);
  };

  return (
    <div className="lens-app">
      <section
        className="catalog-content"
        style={{ padding: "2rem" }}
      >
        <Link to="/" className="back-btn">
          ← Continue Shopping
        </Link>

        <h1 className="section-title">
          🛒 Shopping Cart ({cart.length})
        </h1>

        {cart.length === 0 ? (
          <>
            <div className="empty">
              <h2>Your cart is empty.</h2>
            </div>

            {savedItems.length > 0 && (
              <>
                <h2 style={{ marginTop: "40px" }}>
                  ❤️ Saved For Later
                </h2>

                <div className="cart-left">
                 {savedItems.map((item) => (
  <div
    className="cart-item"
    key={item.id}
  >
    <img
      src={item.image}
      alt={item.name}
      className="cart-image"
    />

    <div className="cart-details">

      <p className="brand">{item.brand}</p>

      <h2>{item.name}</h2>

      <h3 className="cart-price">
        ${item.price}
      </h3>

      <div className="cart-actions">

        <button
          className="compare-btn"
          onClick={() => moveToCart(item)}
        >
          🛒 Move to Cart
        </button>

        <button
          className="compare-btn"
          onClick={() => removeSavedItem(item.id)}
        >
          🗑 Remove
        </button>

      </div>

    </div>

  </div>
))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="cart-layout">
            <div className="cart-left">
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-image"
                  />

                  <div className="cart-details">
                    <p className="brand">
                      {item.brand}
                    </p>

                    <h2>{item.name}</h2>

                    <p className="rating">
                      ⭐ {item.rating} ({item.reviews})
                    </p>

                    <p className="stock">
                      {item.available
                        ? "In Stock"
                        : "Out of Stock"}
                    </p>

                    <h3 className="cart-price">
                      ${item.price}
                    </h3>

                    <div className="quantity">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity || 1}
                      </span>

                      <button
                        className="qty-btn"
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-actions">
                      <button
                        className="compare-btn"
                        onClick={() =>
                          saveForLater(item)
                        }
                      >
                        ❤️ Save for later
                      </button>

                      <button
                        className="compare-btn"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>
                  {shipping === 0
                    ? "FREE"
                    : `$${shipping}`}
                </span>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

             <Link to="/checkout">
             <button className="search-btn checkout-btn">
             Proceed to Checkout
             </button>
             </Link>
             </aside>
          </div>
        )}
      </section>
    </div>
  );
}