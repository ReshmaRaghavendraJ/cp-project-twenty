import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function Addcategory() {
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  // Fetch categories from backend
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => {
    axios
      .get("http://localhost:8080/displayallcategory")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!category.trim()) {
      toast.error("Category cannot be empty");
      return;
    }

    axios
      .post("http://localhost:8080/addcategory", { category })
      .then((res) => {
        toast.success(res.data);
        setCategory("");
        fetchCategories(); // Refresh list
      })
      .catch((err) => toast.error(err.response?.data));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-[calc(100vh-2rem)]">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left side: Form */}
        <div className="w-full lg:w-1/2 bg-white p-6 rounded-xl shadow-lg">
          <form className="space-y-4" onSubmit={handleAddCategory}>
            <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-left">
          Add Category
        </h1>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enter Category
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Category name"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Add +
            </button>
          </form>
        </div>

        {/* Right side: Category List */}
        <div className="w-full lg:w-1/2 bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-left">
        Category List
        </h1>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category Id
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category Name
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categories.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.categoryid}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {categories.length === 0 && (
              <p className="text-gray-500 mt-2">No categories added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
