import { useProducts } from "../context/ProductContext";

export default function ProductItem({ product }) {
  const { removeProduct, setEditingId } = useProducts();

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-name">{product.name}</h3>
          <span className="card-brand">{product.brand}</span>
        </div>
        <span className="card-type">{product.type}</span>
      </div>
      {product.description && <p className="card-desc">{product.description}</p>}
      <div className="card-footer">
        <span className="card-price">₴{product.price.toLocaleString()}</span>
        <div className="card-actions">
          <button className="btn btn-sm btn-outline" onClick={() => setEditingId(product.id)}>
            Edit
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => removeProduct(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}