# Products App — Context API

React app for managing a product catalog.

## How to run

```bash
npm install
npm start
```

## Requirements implemented

- Product list rendered in `ProductList` / `ProductItem` components
- Add product via `ProductForm` with validation:
  - Name ≥ 7 chars, Brand ≥ 5, Type ≥ 6, Price positive integer, Description optional
- Delete product with `removeProduct(id)`
- `ProductContext` + `ProductProvider` share `products`, `addProduct`, `removeProduct`, `updateProduct`
- `useContext` used in all components — no prop drilling

## Additional features

- **Edit product** — click Edit on any card, form switches to edit mode
- **Search** — filter products by name in real time
- **Filter by type** — dropdown built from existing product types
- **localStorage** — not used (state managed via Context)
