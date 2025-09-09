// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import SearchBar from "../components/SearchBar";

// const Home = () => {
//   const [searchResults, setSearchResults] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasSearched, setHasSearched] = useState(false);
//   const navigate = useNavigate();

//   // Mock data for demonstration
//   const mockProducts = [
//     {
//       id: 1,
//       name: "Coca Cola Original",
//       brand: "Coca-Cola",
//       nutriscore: "E",
//       image: "https://via.placeholder.com/200x200?text=Coca+Cola",
//       category: "Beverages",
//     },
//     {
//       id: 2,
//       name: "Organic Whole Milk",
//       brand: "Organic Valley",
//       nutriscore: "B",
//       image: "https://via.placeholder.com/200x200?text=Organic+Milk",
//       category: "Dairy",
//     },
//     {
//       id: 3,
//       name: "Whole Wheat Bread",
//       brand: "Nature's Own",
//       nutriscore: "A",
//       image: "https://via.placeholder.com/200x200?text=Wheat+Bread",
//       category: "Bakery",
//     },
//     {
//       id: 4,
//       name: "Greek Yogurt Plain",
//       brand: "Chobani",
//       nutriscore: "A",
//       image: "https://via.placeholder.com/200x200?text=Greek+Yogurt",
//       category: "Dairy",
//     },
//     {
//       id: 5,
//       name: "Potato Chips Original",
//       brand: "Lay's",
//       nutriScore: "D",
//       image: "https://via.placeholder.com/200x200?text=Potato+Chips",
//       category: "Snacks",
//     },
//     {
//       id: 6,
//       name: "Orange Juice",
//       brand: "Tropicana",
//       nutriscore: "C",
//       image: "https://via.placeholder.com/200x200?text=Orange+Juice",
//       category: "Beverages",
//     },
//   ];

//   const handleSearch = (searchTerm) => {
//     setIsLoading(true);
//     setHasSearched(true);

//     // Simulate API call delay
//     setTimeout(() => {
//       const filtered = mockProducts.filter(
//         (product) =>
//           product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.category.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//       setSearchResults(filtered);
//       setIsLoading(false);
//     }, 1000);
//   };

//   const handleProductClick = (productId) => {
//     navigate(`/product/${productId}`);
//   };

//   const getNutriscoreColor = (score) => {
//     const colors = {
//       A: "bg-green-500",
//       B: "bg-lime-400",
//       C: "bg-yellow-400",
//       D: "bg-orange-400",
//       E: "bg-red-500",
//     };
//     return colors[score] || "bg-gray-400";
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <div className="bg-gradient-to-br from-blue-200 to-blue-400 text-black min-h-screen flex items-center">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
//           <div className="text-center">
//             <h1 className="text-4xl md:text-6xl font-bold mb-6">
//               Discover Healthier Food Choices
//             </h1>
//             <p className="text-xl md:text-2xl mb-12 text-black-400">
//               Get instant nutrition scores and make informed decisions about
//               your food
//             </p>

//             {/* Search Bar */}
//             <SearchBar onSearch={handleSearch} />
//           </div>
//         </div>
//       </div>

//       {/* Search Results Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {isLoading && (
//           <div className="text-center py-12">
//             <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
//             <p className="mt-4 text-gray-600">Searching for products...</p>
//           </div>
//         )}

//         {!isLoading && hasSearched && (
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800 mb-6">
//               Search Results ({searchResults.length} products found)
//             </h2>

//             {searchResults.length === 0 ? (
//               <div className="text-center py-12">
//                 <div className="text-gray-400 mb-4">
//                   <svg
//                     className="w-16 h-16 mx-auto"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-600 mb-2">
//                   No products found
//                 </h3>
//                 <p className="text-gray-500">
//                   Try searching with different keywords
//                 </p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {searchResults.map((product) => (
//                   <div
//                     key={product.id}
//                     onClick={() => handleProductClick(product.id)}
//                     className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 cursor-pointer transform hover:scale-105"
//                   >
//                     <div className="relative">
//                       <img
//                         src={product.image}
//                         alt={product.name}
//                         className="w-full h-48 object-cover rounded-t-lg"
//                       />
//                       <div
//                         className={`absolute top-2 right-2 ${getNutriscoreColor(
//                           product.nutriscore
//                         )} text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}
//                       >
//                         {product.nutriscore}
//                       </div>
//                     </div>
//                     <div className="p-4">
//                       <h3 className="font-semibold text-lg text-gray-800 mb-1 line-clamp-2">
//                         {product.name}
//                       </h3>
//                       <p className="text-gray-600 text-sm mb-2">
//                         {product.brand}
//                       </p>
//                       <div className="flex justify-between items-center">
//                         <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
//                           {product.category}
//                         </span>
//                         <span className="text-green-600 font-semibold text-sm">
//                           View Details →
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {/* Welcome Section (shown when no search has been made) */}
//         {!hasSearched && (
//           <div>
//             {/* About Section - FIRST */}
//             <div className="bg-white py-20" id="about">
//               <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="text-center mb-16">
//                   <h2 className="text-4xl font-bold text-gray-800 mb-6">
//                     About Nutri-Scan
//                   </h2>
//                   <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//                     Nutri-Scan is your trusted companion for making healthier
//                     food choices. Our platform provides comprehensive nutrition
//                     information and easy-to-understand scoring to help you
//                     navigate the complex world of food labels and ingredients.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                   <div className="text-center group">
//                     <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition duration-300 shadow-lg">
//                       <svg
//                         className="w-10 h-10 text-white"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//                         />
//                       </svg>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Verified Information
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       All nutrition data is sourced from official databases and
//                       verified for accuracy to ensure you get reliable
//                       information.
//                     </p>
//                   </div>

//                   <div className="text-center group">
//                     <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition duration-300 shadow-lg">
//                       <svg
//                         className="w-10 h-10 text-white"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                         />
//                       </svg>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Educational Resources
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       Learn about nutrition science and how to interpret food
//                       labels effectively with our comprehensive guides.
//                     </p>
//                   </div>

//                   <div className="text-center group">
//                     <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition duration-300 shadow-lg">
//                       <svg
//                         className="w-10 h-10 text-white"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M13 10V3L4 14h7v7l9-11h-7z"
//                         />
//                       </svg>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Smart Recommendations
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       Get personalized suggestions for healthier alternatives
//                       based on your dietary preferences and goals.
//                     </p>
//                   </div>
//                 </div>

//                 {/* Stats Section */}
//                 <div className="mt-16 bg-gray-50 rounded-2xl p-8">
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
//                     <div>
//                       <div className="text-3xl font-bold text-green-600 mb-2">
//                         5K+
//                       </div>
//                       <div className="text-gray-600">Products Analyzed</div>
//                     </div>
//                     {/* <div>
//                       <div className="text-3xl font-bold text-blue-600 mb-2">
//                         10K+
//                       </div>
//                       <div className="text-gray-600">Happy Users</div>
//                     </div> */}
//                     <div>
//                       <div className="text-3xl font-bold text-purple-600 mb-2">
//                         99%
//                       </div>
//                       <div className="text-gray-600">Data Accuracy</div>
//                     </div>
//                     <div>
//                       <div className="text-3xl font-bold text-orange-600 mb-2">
//                         24/7
//                       </div>
//                       <div className="text-gray-600">Available</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Gap between sections */}
//             <div className="py-3"></div>

//             {/* How Nutri-Scan Works - SECOND */}
//             <div className="bg-gray-50 py-20" id="how-it-works">
//               <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="text-center mb-16">
//                   <h2 className="text-4xl font-bold text-gray-800 mb-6">
//                     How Nutri-Scan Works
//                   </h2>
//                   <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//                     Our simple three-step process makes it easy to discover
//                     healthier food options and make informed decisions about
//                     what you eat.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
//                   <div className="text-center group">
//                     <div className="relative mb-8">
//                       <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto transform group-hover:scale-110 transition duration-300 shadow-xl">
//                         <svg
//                           className="w-12 h-12 text-white"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                           />
//                         </svg>
//                       </div>
//                       <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
//                         <span className="text-green-600 font-bold">1</span>
//                       </div>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Search Products
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       Simply search for any food product using our intuitive
//                       search bar. Type in the product name, brand, or even scan
//                       a barcode.
//                     </p>
//                   </div>

//                   <div className="text-center group">
//                     <div className="relative mb-8">
//                       <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto transform group-hover:scale-110 transition duration-300 shadow-xl">
//                         <svg
//                           className="w-12 h-12 text-white"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4"
//                           />
//                         </svg>
//                       </div>
//                       <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
//                         <span className="text-blue-600 font-bold">2</span>
//                       </div>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Get Nutrition Score
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       View instant nutrition scores from A (healthiest) to E
//                       (least healthy), plus detailed nutritional information and
//                       ingredients.
//                     </p>
//                   </div>

//                   <div className="text-center group">
//                     <div className="relative mb-8">
//                       <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center mx-auto transform group-hover:scale-110 transition duration-300 shadow-xl">
//                         <svg
//                           className="w-12 h-12 text-white"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M13 10V3L4 14h7v7l9-11h-7z"
//                           />
//                         </svg>
//                       </div>
//                       <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
//                         <span className="text-purple-600 font-bold">3</span>
//                       </div>
//                     </div>
//                     <h3 className="text-2xl font-semibold mb-4 text-gray-800">
//                       Make Better Choices
//                     </h3>
//                     <p className="text-gray-600 leading-relaxed">
//                       Use detailed nutrition information and our recommendations
//                       to make healthier food decisions for you and your family.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;











import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import foods from "../data/foods.js"; 

const Home = ({ currentUser }) => { 
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (searchTerm) => {
    setIsLoading(true);
    setHasSearched(true);
    
    const filtered = foods.filter(
      (product) =>
        product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brands.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.categories.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setSearchResults(filtered);
    setIsLoading(false);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const getNutriscoreColor = (score) => {
    const colors = {
      'A': "bg-green-500",
      'B': "bg-lime-400",
      'C': "bg-yellow-400",
      'D': "bg-orange-400",
      'E': "bg-red-500",
    };
    return colors[score] || "bg-gray-400";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-200 to-blue-400 text-black min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Healthier Food Choices
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-black-400">
              Get instant nutrition scores and make informed decisions about
              your food
            </p>
            
            {/* The SearchBar component is now rendered unconditionally */}
            <SearchBar onSearch={handleSearch} />
            
          </div>
        </div>
      </div>

      {/* Conditional Rendering of Search Results and Welcome Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* The rest of the content remains the same */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            <p className="mt-4 text-gray-600">Searching for products...</p>
          </div>
        )}

        {hasSearched && !isLoading && searchResults.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No products found
            </h3>
            <p className="text-gray-500">
              Try searching with different keywords
            </p>
          </div>
        )}

        {hasSearched && !isLoading && searchResults.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Search Results ({searchResults.length} products found)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 cursor-pointer transform hover:scale-105"
                >
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.product_name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div
                      className={`absolute top-2 right-2 ${getNutriscoreColor(
                        product.nutriscore_grade
                      )} text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}
                    >
                      {product.nutriscore_grade}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800 mb-1 line-clamp-2">
                      {product.product_name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {product.brands}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                        {product.categories.split(',')[0]}
                      </span>
                      <span className="text-green-600 font-semibold text-sm">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!hasSearched && (
          <div>
            <div className="bg-white py-20" id="about">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-800 mb-6">
                    About Nutri-Scan
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Nutri-Scan is your trusted companion for making healthier
                    food choices. Our platform provides comprehensive nutrition
                    information and easy-to-understand scoring to help you
                    navigate the complex world of food labels and ingredients.
                  </p>
                </div>
              </div>
            </div>

            <div className="py-3"></div>

            <div className="bg-gray-50 py-20" id="how-it-works">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-800 mb-6">
                    How Nutri-Scan Works
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Our simple three-step process makes it easy to discover
                    healthier food options and make informed decisions about
                    what you eat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;