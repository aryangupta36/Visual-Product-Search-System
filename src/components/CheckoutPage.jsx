import { useState } from "react";
import { Link } from "react-router-dom";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  FaGooglePay,
  FaCcVisa,
  FaCcMastercard,
  FaLock
} from "react-icons/fa";

import { SiPhonepe, SiPaytm } from "react-icons/si";

export default function CheckoutPage() {
  const [cart, setCart] = useLocalStorage("lens-cart", []);

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const shipping = 0;
  const tax = subtotal * 0.1;
  const total = subtotal + tax + shipping;

  const [payment, setPayment] = useState("cod");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    upi: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
<div className="delivery-banner">

    🚚 FREE Delivery

    <span>

        Estimated arrival:
        <strong> Tomorrow</strong>

    </span>

</div>
  const placeOrder = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all delivery details.");
      return;
    }

    if (payment === "upi" && !form.upi) {
      alert("Please enter your UPI ID.");
      return;
    }

    if (payment === "card") {
      if (
        !form.cardNumber ||
        !form.cardName ||
        !form.expiry ||
        !form.cvv
      ) {
        alert("Please enter all card details.");
        return;
      }
    }

    if (payment === "cod") {
      alert("🎉 Order Placed!\nPayment: Cash on Delivery");
    }

    if (payment === "upi") {
      alert("✅ UPI Payment Successful!\nOrder Placed");
    }

    if (payment === "card") {
      alert("💳 Card Payment Successful!\nOrder Placed");
    }

    setCart([]);
  };

  return (
    <div className="lens-app">

      <Link to="/cart" className="back-btn">
        ← Back to Cart
      </Link>

      <h1 className="section-title">
        Checkout
      </h1>

      <div className="checkout-page">

        {/* LEFT */}

        <div className="checkout-left">

          <div className="checkout-card">

            <h2>Delivery Address</h2>

            <input
              name="name"
              placeholder="Full Name"
              onChange={change}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              onChange={change}
            />

            <input
              name="email"
              placeholder="Email"
              onChange={change}
            />

            <textarea
              name="address"
              placeholder="Address"
              onChange={change}
            />

            <div className="two-input">

              <input
                name="city"
                placeholder="City"
                onChange={change}
              />

              <input
                name="state"
                placeholder="State"
                onChange={change}
              />

            </div>

            <input
              name="pincode"
              placeholder="Pincode"
              onChange={change}
            />

          </div>

          <div className="checkout-card">
<h2>Payment Method</h2>

<div
    className={`payment-box ${payment === "cod" ? "active" : ""}`}
    onClick={() => setPayment("cod")}
>
    <label>
        <input
            type="radio"
            checked={payment === "cod"}
            readOnly
        />

        <div>

            <strong>Cash on Delivery</strong>

            <p>Pay when your order arrives.</p>

        </div>

    </label>
</div>

<div
    className={`payment-box ${payment === "upi" ? "active" : ""}`}
    onClick={() => setPayment("upi")}
>

    <label>

        <input
            type="radio"
            checked={payment === "upi"}
            readOnly
        />

        <div>

            <strong>UPI</strong>

<div className="payment-icons">

    <FaGooglePay />

    <SiPhonepe />

    <SiPaytm />

</div> 
        </div>

    </label>

    {payment === "upi" && (

        <>

            <input
                name="upi"
                placeholder="example@paytm"
                value={form.upi}
                onChange={change}
            />

        </>

    )}

</div>

<div
    className={`payment-box ${payment === "card" ? "active" : ""}`}
    onClick={() => setPayment("card")}
>

    <label>

        <input
            type="radio"
            checked={payment === "card"}
            readOnly
        />

        <div>

            <strong>Credit / Debit Card</strong>

<div className="payment-icons">

    <FaCcVisa />

    <FaCcMastercard />

    <span className="rupay-logo">
        RuPay
    </span>

</div>
        </div>

    </label>

    {payment === "card" && (

        <>

            <input
                name="cardNumber"
                placeholder="Card Number"
                value={form.cardNumber}
                onChange={change}
            />

            <input
                name="cardName"
                placeholder="Name on Card"
                value={form.cardName}
                onChange={change}
            />

            <div className="two-input">

                <input
                    name="expiry"
                    placeholder="MM / YY"
                    value={form.expiry}
                    onChange={change}
                />

                <input
                    name="cvv"
                    placeholder="CVV"
                    value={form.cvv}
                    onChange={change}
                />

            </div>

        </>

    )}

</div>
          </div>

        </div>

        {/* RIGHT */}

        <div className="checkout-right">

         <div className="checkout-card sticky">

    <h2>Order Summary</h2>

    <div className="checkout-products">

        {cart.map(item => (

            <div className="summary-product" key={item.id}>

                <img
                    src={item.image}
                    alt={item.name}
                />

                <div className="summary-details">

                    <h4>{item.name}</h4>

                    <p>Qty: {item.quantity}</p>

                    <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                    </strong>

                </div>

            </div>

        ))}

    </div>

    <hr />

    <div className="summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
    </div>

    <div className="summary-row">
        <span>Shipping</span>
        <span style={{ color: "green" }}>FREE</span>
    </div>

    <div className="summary-row">
        <span>Tax</span>
        <span>${tax.toFixed(2)}</span>
    </div>

    <div className="summary-row">
        <span>Estimated Delivery</span>
        <span>Tomorrow</span>
    </div>

    <hr />

    <div className="summary-total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
    </div>

   <div className="secure-payment">

    <FaLock />

    <div>

        <strong>Secure Transaction</strong>

        <p>

            Your payment information is encrypted using SSL technology.

        </p>

    </div>

</div>

    <button
        className="checkout-btn"
        onClick={placeOrder}
    >
        Place Your Order
    </button>

</div>
        </div>

      </div>

    </div>
  );
}