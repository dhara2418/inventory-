import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../features/products/productSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return (
    <div className="flex justify-center p-10">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white border-b border-gray-300">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Name</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Price</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Stock</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center w-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map((p) => (
              <tr
                key={p.id}
                className={`transition-colors hover:bg-gray-50/50 ${
                  p.stock < 5 ? "bg-red-50 hover:bg-red-100/50" : ""
                }`}
              >
                <td className="px-6 py-4 font-medium text-gray-800">{p.name}</td>
                <td className="px-6 py-4 text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-medium border border-blue-100">
                    {p.category || "General"}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600 font-semibold">₹{p.price}</td>
                <td className="px-6 py-4 text-gray-600">
                  {p.stock < 5 ? (
                    <span className="text-red-500 font-bold">{p.stock} (Low)</span>
                  ) : (
                    <span>{p.stock}</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => dispatch(deleteProduct(p.id))}
                    className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm active:scale-95"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {items.length === 0 && (
        <p className="text-center py-10 text-gray-400">Inventory is empty. Add some products!</p>
      )}
    </div>
  );
};

export default ProductList;