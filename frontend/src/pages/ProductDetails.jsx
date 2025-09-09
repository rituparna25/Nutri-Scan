// import React from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// const ProductDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // Mock product data - in real app this would come from API based on id
//   const mockProduct = {
//     id: parseInt(id),
//     name: 'Coca Cola Original',
//     brand: 'Coca-Cola',
//     nutriscore: 'E',
//     image: 'https://via.placeholder.com/400x400?text=Coca+Cola',
//     category: 'Beverages',
//     barcode: '1234567890123',
//     ingredients: 'Carbonated water, High fructose corn syrup, Caramel color, Phosphoric acid, Natural flavor, Caffeine',
//     nutritionPer100g: {
//       energy: '180 kJ (43 kcal)',
//       fat: '0g',
//       saturatedFat: '0g',
//       carbohydrates: '10.6g',
//       sugars: '10.6g',
//       fiber: '0g',
//       protein: '0g',
//       salt: '0g'
//     },
//     allergens: 'None',
//     additives: ['E150d (Caramel IV)', 'E338 (Phosphoric acid)'],
//     packaging: 'Aluminum can - recyclable',
//     origins: 'Manufactured in USA',
//     stores: ['Walmart', 'Target', 'CVS', 'Local supermarkets']
//   };

//   const getNutriscoreColor = (score) => {
//     const colors = {
//       'A': 'bg-green-500',
//       'B': 'bg-lime-400',
//       'C': 'bg-yellow-400',
//       'D': 'bg-orange-400',
//       'E': 'bg-red-500'
//     };
//     return colors[score] || 'bg-gray-400';
//   };

//   const getNutriscoreDescription = (score) => {
//     const descriptions = {
//       'A': 'Very good nutritional quality',
//       'B': 'Good nutritional quality',
//       'C': 'Fair nutritional quality',
//       'D': 'Poor nutritional quality',
//       'E': 'Very poor nutritional quality'
//     };
//     return descriptions[score] || 'Unknown quality';
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Back Button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center text-green-600 hover:text-green-700 mb-6 transition duration-300"
//         >
//           <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//           </svg>
//           Back to search results
//         </button>

//         <div className="bg-white shadow-xl rounded-lg overflow-hidden">
//           <div className="md:flex">
//             {/* Product Image */}
//             <div className="md:w-1/3 bg-gray-100 flex items-center justify-center p-8">
//               <img
//                 src={mockProduct.image}
//                 alt={mockProduct.name}
//                 className="max-w-full h-auto rounded-lg shadow-md"
//               />
//             </div>

//             {/* Product Info */}
//             <div className="md:w-2/3 p-8">
//               <div className="flex items-start justify-between mb-4">
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900 mb-2">{mockProduct.name}</h1>
//                   <p className="text-xl text-gray-600 mb-2">{mockProduct.brand}</p>
//                   <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
//                     {mockProduct.category}
//                   </span>
//                 </div>

//                 {/* Nutri-Score */}
//                 <div className="text-center">
//                   <div className={`${getNutriscoreColor(mockProduct.nutriscore)} text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mb-2`}>
//                     {mockProduct.nutriscore}
//                   </div>
//                   <p className="text-sm text-gray-600">Nutri-Score</p>
//                   <p className="text-xs text-gray-500 mt-1">{getNutriscoreDescription(mockProduct.nutriscore)}</p>
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <p className="text-gray-700">
//                   <strong>Barcode:</strong> {mockProduct.barcode}
//                 </p>
//               </div>

//               {/* Nutrition Facts */}
//               <div className="mb-8">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4">Nutrition Facts (per 100g)</h2>
//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {Object.entries(mockProduct.nutritionPer100g).map(([key, value]) => (
//                       <div key={key} className="text-center">
//                         <p className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
//                         <p className="font-semibold text-gray-900">{value}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Ingredients */}
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Ingredients</h3>
//                 <p className="text-gray-700">{mockProduct.ingredients}</p>
//               </div>

//               {/* Additives */}
//               {mockProduct.additives.length > 0 && (
//                 <div className="mb-6">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">Additives</h3>
//                   <div className="flex flex-wrap gap-2">
//                     {mockProduct.additives.map((additive, index) => (
//                       <span key={index} className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
//                         {additive}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Additional Info */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">Packaging</h3>
//                   <p className="text-gray-700">{mockProduct.packaging}</p>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">Origins</h3>
//                   <p className="text-gray-700">{mockProduct.origins}</p>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">Available At</h3>
//                   <div className="flex flex-wrap gap-2">
//                     {mockProduct.stores.map((store, index) => (
//                       <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
//                         {store}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="mt-8 flex flex-wrap gap-4">
//                 <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition duration-300">
//                   Add to Favorites
//                 </button>
//                 <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition duration-300">
//                   Share Product
//                 </button>
//                 <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-medium transition duration-300">
//                   Report Issue
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Nutri-Score Explanation */}
//         <div className="mt-8 bg-white shadow-lg rounded-lg p-6">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Nutri-Score</h2>
//           <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//             {['A', 'B', 'C', 'D', 'E'].map((grade, index) => (
//               <div key={grade} className="text-center">
//                 <div className={`${getNutriscoreColor(grade)} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-2`}>
//                   {grade}
//                 </div>
//                 <p className="text-sm text-gray-600">{getNutriscoreDescription(grade)}</p>
//               </div>
//             ))}
//           </div>
//           <p className="text-gray-600 mt-4 text-sm">
//             Nutri-Score is a nutrition labeling system that assigns a grade from A (best) to E (worst) based on the nutritional quality of food products.
//             It takes into account both positive (fiber, protein, fruits and vegetables) and negative (energy, saturated fat, sugars, salt) nutritional elements.
//           </p>
//         </div>

//         {/* Similar Products */}
//         <div className="mt-8 bg-white shadow-lg rounded-lg p-6">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Similar Products</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//             {[
//               { id: 2, name: 'Pepsi Cola', brand: 'PepsiCo', nutriscore: 'E' },
//               { id: 7, name: 'Diet Coke', brand: 'Coca-Cola', nutriscore: 'B' },
//               { id: 8, name: 'Sprite', brand: 'Coca-Cola', nutriscore: 'D' },
//               { id: 9, name: 'Orange Crush', brand: 'Keurig Dr Pepper', nutriscore: 'E' }
//             ].map((product) => (
//               <div
//                 key={product.id}
//                 onClick={() => navigate(`/product/${product.id}`)}
//                 className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-300 cursor-pointer"
//               >
//                 <div className="flex justify-between items-start mb-2">
//                   <div>
//                     <h3 className="font-semibold text-gray-800">{product.name}</h3>
//                     <p className="text-sm text-gray-600">{product.brand}</p>
//                   </div>
//                   <div className={`${getNutriscoreColor(product.nutriscore)} text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs`}>
//                     {product.nutriscore}
//                   </div>
//                 </div>
//                 <p className="text-green-600 text-sm font-medium">View Details →</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import foods from "../data/foods.js"; // Import the hardcoded database

const ProductDetails = () => {
  // Get the 'id' parameter from the URL
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the product in the foods array by matching the ID
  const product = foods.find((food) => food.id === parseInt(id));

  // If no product is found, you can show a "Not Found" message or redirect
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-600 mb-4">
            The product you are looking for does not exist.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Helper functions
  const getNutriscoreColor = (score) => {
    const colors = {
      A: "bg-green-500",
      B: "bg-lime-400",
      C: "bg-yellow-400",
      D: "bg-orange-400",
      E: "bg-red-500",
    };
    return colors[score] || "bg-gray-400";
  };

  const getNutriscoreDescription = (score) => {
    const descriptions = {
      A: "Very good nutritional quality",
      B: "Good nutritional quality",
      C: "Fair nutritional quality",
      D: "Poor nutritional quality",
      E: "Very poor nutritional quality",
    };
    return descriptions[score] || "Unknown quality";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-green-600 hover:text-green-700 mb-6 transition duration-300"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to search results
        </button>

        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/3 bg-gray-100 flex items-center justify-center p-8">
              <img
                src={product.image}
                alt={product.product_name}
                className="max-w-full h-auto rounded-lg shadow-md"
              />
            </div>

            {/* Product Info */}
            <div className="md:w-2/3 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.product_name}
                  </h1>
                  <p className="text-xl text-gray-600 mb-2">{product.brands}</p>
                  <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {product.categories.split(",")[0]}
                  </span>
                </div>

                {/* Nutri-Score */}
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`${getNutriscoreColor(
                      product.nutriscore_grade
                    )} text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mb-2`}
                  >
                    {product.nutriscore_grade}
                  </div>
                  <p className="text-sm text-gray-600">Nutriscore Grade</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {getNutriscoreDescription(product.nutriscore_grade)}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-700">
                  <strong>Barcode:</strong> {product.barcode}
                </p>
              </div>

              {/* Nutrition Facts */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Nutrition Facts (per 100g)
                </h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Updated to show keys from your foods.js */}
                    <div>
                      <p className="font-semibold text-gray-900">
                        Energy: {product.energy_kcal_100g} kcal
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Fat: {product.fat_100g} g
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Saturated Fat: {product.saturated_fat_100g} g
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Carbohydrates: {product.carbohydrates_100g} g
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Sugars: {product.sugar_100g} g
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Protein: {product.protein_100g} g
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Salt: {product.salt_100g} g
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Ingredients
                </h3>
                <p className="text-gray-700">{product.ingredients}</p>
              </div>

              {/* Additives */}
              {product.additives && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Additives
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.additives.split(",").map((additive, index) => (
                      <span
                        key={index}
                        className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm"
                      >
                        {additive.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition duration-300">
                  Add to Favorites
                </button>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition duration-300">
                  Share Product
                </button>
                <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-medium transition duration-300">
                  Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Nutri-Score Explanation and Similar Products (unchanged) */}
        <div className="mt-8 bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Understanding Nutri-Score
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {["A", "B", "C", "D", "E"].map((grade) => (
              <div key={grade} className="text-center">
                <div
                  className={`${getNutriscoreColor(
                    grade
                  )} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-2`}
                >
                  {grade}
                </div>
                <p className="text-sm text-gray-600">
                  {getNutriscoreDescription(grade)}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-4 text-sm">
            Nutri-Score is a nutrition labeling system that assigns a grade from
            A (best) to E (worst) based on the nutritional quality of food
            products. It takes into account both positive (fiber, protein,
            fruits and vegetables) and negative (energy, saturated fat, sugars,
            salt) nutritional elements.
          </p>
        </div>

        <div className="mt-8 bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Similar Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* The similar products section is still hardcoded */}
            {foods.slice(0, 4).map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-300 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {product.product_name}
                    </h3>
                    <p className="text-sm text-gray-600">{product.brands}</p>
                  </div>
                  <div
                    className={`${getNutriscoreColor(
                      product.nutriscore_grade
                    )} text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs`}
                  >
                    {product.nutriscore_grade}
                  </div>
                </div>
                <p className="text-green-600 text-sm font-medium">
                  View Details →
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
