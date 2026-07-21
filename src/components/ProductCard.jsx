import Icon from "./Icon";

export default function ProductCard({
  product,
  viewMode,
  onOpen,
  onToggleWishlist,
  wished,
  onCompareToggle,
  compared,
  onToggleCart,
  inCart,
}) {
  return (
    <article className={`product-card ${viewMode}`}>
      <button className="wishlist" onClick={() => onToggleWishlist(product.id)} aria-label="Save product">
        <Icon name="heart" size={14} />
      </button>
      
      <div className="image-wrap" onClick={() => onOpen(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="match-badge">{product.match}% match</span>
        {!product.available && <span className="stock-badge">Out of stock</span>}
      </div>
      <div className="product-meta">
        <p className="brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <div className="row">
          <span>${product.price}</span>
          <span>
            <Icon name="star" size={13} className="inline-icon" /> {product.rating} ({product.reviews})
          </span>
        </div>
        <button className={`compare-btn ${compared ? "active" : ""}`} onClick={() => onCompareToggle(product)}>
          <Icon name="compare" size={14} className="inline-icon" /> {compared ? "Added" : "Compare"}
        </button>
        <button
  className={`compare-btn ${inCart ? "active" : ""}`}
  onClick={() => onToggleCart(product)}
>
  🛒 {inCart ? "Remove from Cart" : "Add to Cart"}
</button>
      </div>
    </article>
  );
}

