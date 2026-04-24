export default function Dashboard() {
  const products = [
    { id: 1, name: "Product 1", price: "$50" },
    { id: 2, name: "Product 2", price: "$80" },
  ];

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex justify-center p-6">
      
      {/* Container */}
      <div className="w-full max-w-6xl">
        
        {/* Header */}
        <h1 className="text-4xl font-bold mb-10 tracking-wide">
          Dashboard
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Products Card */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition">

            <h2 className="text-2xl font-semibold mb-6">Products</h2>

            <div className="space-y-4">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex justify-between items-center bg-white/10 px-4 py-3 rounded-lg hover:bg-white/20 transition"
                >
                  <span className="text-lg">{p.name}</span>
                  <span className="font-bold text-blue-400">
                    {p.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sales Graph */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl">

            <h2 className="text-2xl font-semibold mb-6">Sales Graph</h2>

            <div className="space-y-4">
              <div className="h-3 bg-linear-to-r from-blue-500 to-cyan-400 rounded w-[80%]"></div>
              <div className="h-3 bg-linear-to-r from-blue-500 to-cyan-400 rounded w-[60%]"></div>
              <div className="h-3 bg-linear-to-r from-blue-500 to-cyan-400 rounded w-[90%]"></div>
              <div className="h-3 bg-linear-to-r from-blue-500 to-cyan-400 rounded w-[50%]"></div>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}