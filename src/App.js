import { ProductProvider, useProducts } from "./context/ProductContext";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import "./index.css";

function AppInner() {
  const { editingId, setEditingId, allProducts } = useProducts();
  const editProduct = allProducts.find((p) => p.id === editingId) || null;

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Products</h1>
        <span className="header-sub">Manage your catalog</span>
      </header>
      <main className="main">
        <aside className="sidebar">
          <ProductForm
            editProduct={editProduct}
            onCancel={() => setEditingId(null)}
          />
        </aside>
        <section className="content">
          <ProductList />
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <AppInner />
    </ProductProvider>
  );
}