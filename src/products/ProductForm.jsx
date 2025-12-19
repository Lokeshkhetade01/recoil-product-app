import { useState, useEffect } from "react";
import { useRecoilState } from "recoil";
import { productsState, pageState } from "../recoil/atoms/productAtoms";

const ProductForm = ({ editProduct, setEditProduct }) => {
  const [, setProducts] = useRecoilState(productsState);
  const [, setPage] = useRecoilState(pageState);

  const [form, setForm] = useState({
    id: null,
    name: "",
    price: "",
    category: "",
    image: "",
  });

  // 🔁 edit mode handle
  useEffect(() => {
    if (editProduct) {
      setForm(editProduct);
    } else {
      resetForm();
    }
  }, [editProduct]);

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      price: "",
      category: "",
      image: "",
    });
  };

  // 🖼 image handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // 🚀 submit
  const submit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.category || !form.image) {
      alert("All fields required");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      category: form.category.trim().toLowerCase(),
    };

    if (editProduct) {
      // ✅ update
      setProducts((prev) =>
        prev.map((p) => (p.id === form.id ? productData : p))
      );
      setEditProduct(null);
    } else {
      // ✅ add (IMPORTANT FIX)
      setProducts((prev) => [
        ...prev,
        { ...productData, id: Date.now() },
      ]);
    }

    setPage(1); // reset pagination
    resetForm();
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-4">
      <input
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, name: e.target.value }))
        }
        className="border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white"
      />

      <input
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, price: e.target.value }))
        }
        className="border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white"
      />

      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, category: e.target.value }))
        }
        className="border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white"
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white"
      />

      {form.image && (
        <img
          src={form.image}
          alt="preview"
          className="w-12 h-12 object-cover rounded"
        />
      )}

      <button
        type="submit"
        className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700"
      >
        {editProduct ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default ProductForm;
