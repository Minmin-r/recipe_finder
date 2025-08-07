import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import { searchRecipes, getMockRecipes } from '../services/api';

const RecipeSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mealType, setMealType] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const mealTypes = [
    { value: '', label: 'All Meals' },
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'dinner', label: 'Dinner' },
    { value: 'snack', label: 'Snack' },
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      // For demo purposes, use mock data if no API key is set
      const data = await searchRecipes(searchQuery, mealType);
      setRecipes(data.results || []);
    } catch (err) {
      console.log('Using mock data due to API error');
      const mockData = getMockRecipes();
      const filteredRecipes = mockData.results.filter(recipe => {
        const matchesQuery = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMealType = !mealType || recipe.mealType === mealType;
        return matchesQuery && matchesMealType;
      });
      setRecipes(filteredRecipes);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newMealType) => {
    setMealType(newMealType);
    if (hasSearched && searchQuery.trim()) {
      // Re-search with new filter
      const filteredRecipes = getMockRecipes().results.filter(recipe => {
        const matchesQuery = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMealType = !newMealType || recipe.mealType === newMealType;
        return matchesQuery && matchesMealType;
      });
      setRecipes(filteredRecipes);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Find Your Perfect Recipe
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Search for recipes by ingredient, dish name, or cuisine type
        </p>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for recipes (e.g., chicken, pasta, chocolate cake)..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !searchQuery.trim()}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {/* Filter Section */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {mealTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => handleFilterChange(type.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                mealType === type.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="loading-spinner"></div>
          <span className="ml-3 text-gray-600">Searching for recipes...</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      )}

      {/* Results Section */}
      {!loading && !error && (
        <div>
          {hasSearched && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Search Results
              </h3>
              <p className="text-gray-600">
                Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
                {searchQuery && ` for "${searchQuery}"`}
                {mealType && ` in ${mealTypes.find(t => t.value === mealType)?.label}`}
              </p>
            </div>
          )}

          {recipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : hasSearched ? (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
                <p className="text-lg font-medium text-gray-600 mb-2">No recipes found</p>
                <p className="text-gray-500">Try adjusting your search terms or filters</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-lg font-medium text-gray-600 mb-2">Ready to discover recipes?</p>
                <p className="text-gray-500">Enter an ingredient or dish name to get started</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipeSearch; 