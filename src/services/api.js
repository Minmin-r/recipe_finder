import axios from 'axios';

// Spoonacular API configuration
const API_KEY = 'YOUR_SPOONACULAR_API_KEY'; // Replace with your actual API key
const BASE_URL = 'https://api.spoonacular.com/recipes';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apiKey: API_KEY,
  },
});

export const searchRecipes = async (query, mealType = '', offset = 0) => {
  try {
    const params = {
      query,
      number: 12,
      offset,
      addRecipeInformation: true,
      fillIngredients: true,
    };

    if (mealType) {
      params.type = mealType;
    }

    const response = await api.get('/complexSearch', { params });
    return response.data;
  } catch (error) {
    console.error('Error searching recipes:', error);
    throw error;
  }
};

export const getRecipeById = async (id) => {
  try {
    const response = await api.get(`/${id}/information`);
    return response.data;
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    throw error;
  }
};

// For demo purposes, if no API key is provided, return mock data
export const getMockRecipes = () => {
  return {
    results: [
      {
        id: 1,
        title: 'Spaghetti Carbonara',
        image: 'https://spoonacular.com/recipeImages/1-556x370.jpg',
        readyInMinutes: 30,
        servings: 4,
        calories: 450,
        mealType: 'dinner',
      },
      {
        id: 2,
        title: 'Chicken Caesar Salad',
        image: 'https://spoonacular.com/recipeImages/2-556x370.jpg',
        readyInMinutes: 20,
        servings: 2,
        calories: 320,
        mealType: 'lunch',
      },
      {
        id: 3,
        title: 'Blueberry Pancakes',
        image: 'https://spoonacular.com/recipeImages/3-556x370.jpg',
        readyInMinutes: 25,
        servings: 4,
        calories: 280,
        mealType: 'breakfast',
      },
      {
        id: 4,
        title: 'Grilled Salmon',
        image: 'https://spoonacular.com/recipeImages/4-556x370.jpg',
        readyInMinutes: 35,
        servings: 2,
        calories: 380,
        mealType: 'dinner',
      },
      {
        id: 5,
        title: 'Vegetable Stir Fry',
        image: 'https://spoonacular.com/recipeImages/5-556x370.jpg',
        readyInMinutes: 15,
        servings: 3,
        calories: 220,
        mealType: 'lunch',
      },
      {
        id: 6,
        title: 'Oatmeal with Berries',
        image: 'https://spoonacular.com/recipeImages/6-556x370.jpg',
        readyInMinutes: 10,
        servings: 1,
        calories: 180,
        mealType: 'breakfast',
      },
    ],
    totalResults: 6,
  };
};

export const getMockRecipeDetail = (id) => {
  const recipes = {
    1: {
      id: 1,
      title: 'Spaghetti Carbonara',
      image: 'https://spoonacular.com/recipeImages/1-556x370.jpg',
      readyInMinutes: 30,
      servings: 4,
      calories: 450,
      mealType: 'dinner',
      ingredients: [
        '400g spaghetti',
        '200g pancetta or guanciale',
        '4 large eggs',
        '100g Pecorino Romano cheese',
        '100g Parmigiano Reggiano',
        'Black pepper',
        'Salt',
      ],
      instructions: [
        'Bring a large pot of salted water to boil and cook spaghetti according to package directions.',
        'Meanwhile, cook pancetta in a large skillet until crispy.',
        'In a bowl, whisk together eggs, grated cheeses, and black pepper.',
        'Drain pasta, reserving 1 cup of pasta water.',
        'Add hot pasta to the skillet with pancetta, remove from heat.',
        'Quickly stir in egg mixture, adding pasta water as needed for creaminess.',
        'Serve immediately with extra cheese and black pepper.',
      ],
      nutrition: {
        calories: 450,
        protein: '18g',
        carbs: '65g',
        fat: '15g',
      },
    },
    2: {
      id: 2,
      title: 'Chicken Caesar Salad',
      image: 'https://spoonacular.com/recipeImages/2-556x370.jpg',
      readyInMinutes: 20,
      servings: 2,
      calories: 320,
      mealType: 'lunch',
      ingredients: [
        '2 chicken breasts',
        '1 head romaine lettuce',
        '1/2 cup Caesar dressing',
        '1/4 cup grated Parmesan cheese',
        '1/2 cup croutons',
        'Black pepper',
        'Salt',
      ],
      instructions: [
        'Season chicken breasts with salt and pepper.',
        'Grill or pan-fry chicken until cooked through, about 6-8 minutes per side.',
        'Let chicken rest for 5 minutes, then slice.',
        'Chop romaine lettuce and place in a large bowl.',
        'Add Caesar dressing and toss to coat.',
        'Top with sliced chicken, Parmesan cheese, and croutons.',
        'Serve immediately.',
      ],
      nutrition: {
        calories: 320,
        protein: '28g',
        carbs: '8g',
        fat: '18g',
      },
    },
  };
  
  return recipes[id] || recipes[1];
}; 