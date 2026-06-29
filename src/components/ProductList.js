import { useProducts } from "../context/ProductContext";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const { products, searchQuery, setSearchQuery, filterType, setFilterType, uniqueTypes } = useProducts();

  return (
    <div className="list-section">
      <div className="toolbar">
        <input
          className="input search-input"
          type="text"
          placeholder="Search by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className="input select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All types</option>
          {uniqueTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {products.length === 0 ? (
        <div className="empty">
          <span className="empty-icon">📦</span>
          <p>No products found.</p>
        </div>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductItem key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}