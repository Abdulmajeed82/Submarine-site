import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Star, 
  ShoppingCart,
  Eye,
  ChevronDown,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart } = useCart();

  // Mock product data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Deep Explorer Pro',
        category: 'professional',
        price: 250000,
        rating: 4.8,
        reviews: 124,
        image: 'src/assets/image 4.jpg',
        description: 'Professional-grade submarine for deep sea exploration with advanced navigation systems.',
        features: ['500m depth rating', '8-hour battery life', 'HD cameras', 'Advanced sonar'],
        inStock: true
      },
      {
        id: 2,
        name: 'Recreational Cruiser',
        category: 'recreational',
        price: 150000,
        rating: 4.6,
        reviews: 89,
        image: 'src/assets/image 5.jpg',
        description: 'Perfect for family adventures and marine tourism with comfortable interior.',
        features: ['200m depth rating', '6-passenger capacity', 'Comfortable interior', 'Climate control'],
        inStock: true
      },
      {
        id: 3,
        name: 'Research Vessel',
        category: 'research',
        price: 350000,
        rating: 4.9,
        reviews: 67,
        image: 'src/assets/image 6.jpeg',
        description: 'Advanced research capabilities for marine scientists and oceanographers.',
        features: ['1000m depth rating', 'Scientific equipment', 'Data collection', 'Lab space'],
        inStock: true
      },
      {
        id: 4,
        name: 'Tourist Submarine',
        category: 'commercial',
        price: 200000,
        rating: 4.5,
        reviews: 156,
        image: 'src/assets/image 7.jpeg',
        description: 'Designed for tourist operations with large viewing windows and safety features.',
        features: ['150m depth rating', '12-passenger capacity', 'Large windows', 'Safety systems'],
        inStock: false
      },
      {
        id: 5,
        name: 'Military Grade',
        category: 'military',
        price: 500000,
        rating: 4.7,
        reviews: 23,
        image: '',
        description: 'High-performance submarine designed for military and defense applications.',
        features: ['2000m depth rating', 'Stealth technology', 'Advanced weapons systems', 'Long range'],
        inStock: true
      },
      {
        id: 6,
        name: 'Personal Explorer',
        category: 'personal',
        price: 75000,
        rating: 4.4,
        reviews: 203,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        description: 'Compact personal submarine for individual exploration and adventure.',
        features: ['100m depth rating', '2-passenger capacity', 'Easy operation', 'Portable'],
        inStock: true
      }
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'professional', name: 'Professional' },
    { id: 'recreational', name: 'Recreational' },
    { id: 'research', name: 'Research' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'military', name: 'Military' },
    { id: 'personal', name: 'Personal' }
  ];

  // Filter and sort products
  useEffect(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getCategoryColor = (category) => {
    const colors = {
      professional: 'from-purple-500 to-pink-600',
      recreational: 'from-green-500 to-teal-600',
      research: 'from-blue-500 to-indigo-600',
      commercial: 'from-orange-500 to-red-600',
      military: 'from-gray-700 to-gray-900',
      personal: 'from-cyan-500 to-blue-600'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
      <div className="relative h-48 bg-gradient-to-br from-cyan-400 to-blue-500">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover mix-blend-overlay"
        />
        {!product.inStock && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            Out of Stock
          </div>
        )}
        <div className={`absolute top-4 right-4 bg-gradient-to-r ${getCategoryColor(product.category)} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg`}>
          {product.category}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <div className="text-white text-center">
            <h3 className="text-lg font-bold">{product.name}</h3>
            <p className="text-sm opacity-90">{product.description}</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          <div className="flex items-center">
            {renderStars(product.rating)}
            <span className="ml-1 text-sm text-gray-600">({product.reviews})</span>
          </div>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        <div className="space-y-2 mb-4">
          {product.features.slice(0, 2).map((feature, index) => (
            <div key={index} className="text-sm text-gray-600">• {feature}</div>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">
            ${product.price.toLocaleString()}
          </div>
          <div className="flex space-x-2">
            <Link
              to={`/products/${product.id}`}
              className="p-2 text-gray-600 hover:text-cyan-600 transition-all duration-300 transform hover:scale-110"
            >
              <Eye className="w-5 h-5" />
            </Link>
            <button
              onClick={() => handleAddToCart(product)}
              disabled={!product.inStock}
              className="p-2 text-gray-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 mb-2">Our Submarines</h1>
          <p className="text-gray-600 text-lg">Discover our complete range of high-quality submarines</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search submarines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-transparent rounded-full focus:ring-4 focus:ring-cyan-300 focus:border-cyan-400 bg-gray-50 shadow-lg"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-transparent rounded-full focus:ring-4 focus:ring-cyan-300 focus:border-cyan-400 bg-gray-50 shadow-lg"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border-2 border-transparent rounded-full focus:ring-4 focus:ring-cyan-300 focus:border-cyan-400 bg-gray-50 shadow-lg"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* View Mode */}
            <div className="flex border-2 border-gray-200 rounded-full overflow-hidden shadow-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 ${viewMode === 'grid' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 ${viewMode === 'list' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center px-4 py-3 border-2 border-transparent rounded-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold shadow-lg"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t-2 border-purple-200 lg:hidden">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="50000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-purple-600"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Price Filter */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Price Range</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
              </label>
              <input
                type="range"
                min="0"
                max="1000000"
                step="50000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-purple-600"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600 font-semibold">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-white" />
            </div>
            <p className="text-gray-600 text-lg font-semibold">No products found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange([0, 1000000]);
              }}
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products; 