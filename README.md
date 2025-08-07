# Recipe Finder Web Application

A modern, responsive React web application that helps users discover delicious recipes by searching for ingredients, dish names, or cuisine types. Built with React, Tailwind CSS, and integrated with the Spoonacular API.

## Features

### 🍳 Core Functionality
- **Recipe Search**: Search for recipes using ingredients, dish names, or cuisine types
- **Recipe Details**: View comprehensive recipe information including ingredients, instructions, and nutrition facts
- **Meal Type Filtering**: Filter recipes by meal type (breakfast, lunch, dinner, snack)
- **Responsive Design**: Beautiful, mobile-friendly interface that works on all devices

### 🎨 User Experience
- **Modern UI**: Clean, intuitive interface with smooth animations and hover effects
- **Loading States**: Graceful loading indicators during API calls
- **Error Handling**: User-friendly error messages and fallback content
- **Recipe Cards**: Attractive card layout with recipe images, cooking time, and servings
- **Detailed View**: Comprehensive recipe pages with step-by-step instructions

### 🔧 Technical Features
- **React Hooks**: Uses useState and useEffect for state management
- **React Router**: Client-side routing for seamless navigation
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **API Integration**: Ready for Spoonacular API integration with fallback mock data
- **Component Architecture**: Modular, reusable components

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### API Configuration

The application is configured to work with the Spoonacular API. To use real recipe data:

1. **Get a Spoonacular API Key**
   - Visit [Spoonacular API](https://spoonacular.com/food-api)
   - Sign up for a free account
   - Get your API key from the dashboard

2. **Configure the API Key**
   - Open `src/services/api.js`
   - Replace `'YOUR_SPOONACULAR_API_KEY'` with your actual API key
   - Save the file

3. **Restart the application**
   ```bash
   npm start
   ```

**Note**: The application includes mock data as a fallback, so it will work even without an API key for demonstration purposes.

## Project Structure

```
recipe-finder/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── RecipeCard.js
│   │   ├── RecipeDetail.js
│   │   └── RecipeSearch.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## Features in Detail

### Search Functionality
- Real-time search input with placeholder suggestions
- Search by ingredient, dish name, or cuisine type
- Instant feedback with loading states

### Recipe Cards
- Beautiful card layout with recipe images
- Key information display (cooking time, servings, calories)
- Meal type badges
- Hover effects and smooth transitions

### Recipe Details
- Comprehensive recipe information
- Step-by-step cooking instructions
- Complete ingredient lists
- Nutrition information
- Action buttons for saving and sharing

### Filtering System
- Filter by meal type (breakfast, lunch, dinner, snack)
- Dynamic filter updates
- Clear visual feedback for active filters

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## Customization

### Styling
The application uses Tailwind CSS for styling. You can customize the design by:

1. **Modifying colors**: Update the color palette in `tailwind.config.js`
2. **Adding custom styles**: Edit `src/index.css` for additional styles
3. **Component styling**: Modify individual component classes

### Adding Features
- **New API endpoints**: Add functions to `src/services/api.js`
- **Additional components**: Create new components in `src/components/`
- **Routing**: Add new routes in `src/App.js`

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure environment variables if needed

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically build and deploy your app
3. Configure environment variables in the Vercel dashboard

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

## Acknowledgments

- [Spoonacular API](https://spoonacular.com/food-api) for recipe data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React](https://reactjs.org/) for the framework
- [React Router](https://reactrouter.com/) for routing 