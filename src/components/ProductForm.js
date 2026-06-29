import { useState, useEffect } from "react";
import { useProducts } from "../context/ProductContext";

const empty = { name: "", brand: "", type: "", price: "", description: "" };

function validate(fields) {
  const errors = {};
  if (fields.name.trim().length < 7) errors.name = "At least 7 characters required.";
  if (fields.brand.trim().length < 5) errors.brand = "At least 5 characters required.";
  if (fields.type.trim().length < 6) errors.type = "At least 6 characters required.";
  if (!Number.isInteger(Number(fields.price)) || Number(fields.price) <= 0 || fields.price === "")
    errors.price = "Must be a positive integer.";
  return errors;
}

export default function ProductForm({ editProduct, onCancel }) {
  const { addProduct, updateProduct } = useProducts();
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editProduct) {
      setFields({ ...editProduct, price: String(editProduct.price) });
      setErrors({});
      setTouched({});
    } else {
      setFields(empty);
    }
  }, [editProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, brand: true, type: true, price: true };
    setTouched(allTouched);
    const newErrors = validate(fields);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const data = { ...fields, price: Number(fields.price) };
    if (editProduct) {
      updateProduct(editProduct.id, data);
    } else {
      addProduct(data);
      setFields(empty);
      setTouched({});
    }
  };

  const inputClass = (name) => "input" + (errors[name] && touched[name] ? " input-error" : "");

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">{editProduct ? "Edit Product" : "Add Product"}</h2>

      {[
        { name: "name", label: "Product Name", type: "text", placeholder: "e.g. Running Shoes Pro" },
        { name: "brand", label: "Brand", type: "text", placeholder: "e.g. Adidas" },
        { name: "type", label: "Type", type: "text", placeholder: "e.g. Footwear" },
        { name: "price", label: "Price (₴)", type: "number", placeholder: "e.g. 1500" },
      ].map(({ name, label, type, placeholder }) => (
        <div className="field" key={name}>
          <label className="label">{label}</label>
          <input
            className={inputClass(name)}
            type={type}
            name={name}
            value={fields[name]}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={placeholder}
          />
          {errors[name] && touched[name] && <span className="error-msg">{errors[name]}</span>}
        </div>
      ))}

      <div className="field">
        <label className="label">Description <span className="optional">(optional)</span></label>
        <textarea
          className="input textarea"
          name="description"
          value={fields.description}
          onChange={handleChange}
          placeholder="Short product description..."
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          {editProduct ? "Save Changes" : "Add Product"}
        </button>
        {editProduct && (
          <button className="btn btn-ghost" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}