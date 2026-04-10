import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  return (
    // Background color ko thoda aur light (gray-50) kiya aur flex use kiya centering ke liye
    <div className="p-4 md:p-10 bg-gray-50 min-h-screen font-sans">
      
      {/* Max-width set karne se desktop par ye ekdum faila hua nahi dikhega */}
      <div className="max-w-4xl mx-auto">
        
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Inventory System
          </h1>
          <p className="text-gray-500 mt-1">Manage your stocks and products efficiently.</p>
        </header>

        <main className="space-y-8">
          {/* Form Card wrapper */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <ProductForm />
          </div>

          {/* List Card wrapper */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <ProductList />
          </div>
        </main>

      </div>
    </div>
  );
}

export default App;