export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-64">
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-sm text-gray-600">Brand: {product.brand}</p>
      <p className="text-sm">Nutri-Score: {product.nutriscore}</p>
      <p className="text-sm">NOVA Group: {product.nova}</p>
      <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
        View Details
      </button>
    </div>
  );
}
