import { createContext, useContext, useState } from "react";

const ProductContext = createContext(null);

const initialProducts = [
  { id: 1, name: "Running Shoes Pro", brand: "Adidas", type: "Footwear", price: 3200, description: "Lightweight running shoes for daily training." },
  { id: 2, name: "Wireless Headphones", brand: "Sony", type: "Electronics", price: 5800, description: "Noise-cancelling over-ear headphones." },
  { id: 3, name: "Winter Jacket", brand: "North Face", type: "Clothing", price: 4500, description: "" },
];

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("");
  const [editingId, setEditingId] = useState(null);

  const addProduct = (data) => {
    setProducts((prev) => [...prev, { ...data, id: Date.now() }]);
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduct = (id, data) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    setEditingId(null);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType ? p.type.toLowerCase() === filterType.toLowerCase() : true;
    return matchesSearch && matchesType;
  });

  const uniqueTypes = [...new Set(products.map((p) => p.type))];

  return (
    <ProductContext.Provider value={{
      products: filteredProducts,
      allProducts: products,
      addProduct,
      removeProduct,
      updateProduct,
      searchQuery,
      setSearchQuery,
      filterType,
      setFilterType,
      uniqueTypes,
      editingId,
      setEditingId,
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}