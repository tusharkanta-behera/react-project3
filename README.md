# React Project 3 - Full Stack Python Portfolio

A modern and responsive React.js application showcasing a comprehensive portfolio of React projects with an interactive user interface and dynamic data rendering using Bootstrap 5.

![Project Output](Output.png)

## 🚀 Project Overview

This is a portfolio showcase application built with React 19 and Bootstrap 5 that displays a collection of 10 React projects in an elegant card-based layout. The application demonstrates component-based architecture, props management, and responsive design principles.

## ✨ Features

- **Responsive Design**: Fully responsive layout that works seamlessly across all devices
- **Component-Based Architecture**: Modular components (Navbar, Card, Footer) for better code organization
- **Bootstrap Integration**: Modern UI using Bootstrap 5.3.8 for styling
- **Dynamic Card Rendering**: Reusable Card component that accepts props for flexible content display
- **Project Showcase**: Displays 10 different React projects with images, descriptions, and links
- **Interactive UI**: Clean and professional interface with hover effects and smooth transitions

## 🛠️ Technologies Used

- **React** 19.2.4
- **Bootstrap** 5.3.8
- **JavaScript** (ES6+)
- **CSS3**
- **HTML5**

## 📁 Project Structure

```
project3/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── Project1.png
│   │       ├── Project2.png
│   │       └── ... (Project3-10.png)
│   ├── Components/
│   │   ├── Card.js
│   │   ├── Footer.js
│   │   └── Navbar.js
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   ├── index.js
│   ├── reportWebVitals.js
│   └── setupTests.js
├── Output.png
├── package.json
└── README.md
```

## 🎯 Components

### Navbar Component
- Displays the application title "Full Stack Python - Projects List"
- Provides consistent branding across the application

### Card Component
- Reusable component that accepts props:
  - `img`: Project thumbnail image
  - `title`: Project title
  - `description`: Brief project description
  - `link`: GitHub repository link
- Features a shadow effect and responsive design

### Footer Component
- Displays copyright information
- Shows author name: Tusharkanta Behera

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tusharkanta-behera/react-project3.git
cd react-project3
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📜 Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.\
The page will reload when you make changes.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.\
Optimizes the build for best performance.\
The build is minified and filenames include hashes.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

Ejects the app from Create React App configuration for full customization.

## 🌟 Featured Projects

The application showcases 10 React projects:
1. **React-Project 1** - Programming tutorial playlists showcase
2. **React-Project 2** - Component-based architecture with student cards
3. **React-Project 3** - Interactive user interface with dynamic data (This project)
4. **React-Project 4** - Advanced state management patterns
5. **React-Project 5** - Responsive UI with dynamic rendering
6. **React-Project 6** - Component communication patterns
7. **React-Project 7** - Dynamic data and state management
8. **React-Project 8** - Advanced state management
9. **React-Project 9** - Interactive user interface
10. **React-Project 10** - Component communication patterns

## 📸 Screenshots

The main interface displays:
- A welcoming "Hello, World!" header
- A "Click Me" button for interaction
- A grid of project cards in a responsive layout
- Each card with project thumbnail, title, description, and GitHub link

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

**Tusharkanta Behera**

- GitHub: [@tusharkanta-behera](https://github.com/tusharkanta-behera)

## 📝 License

This project is part of the Full Stack Python learning series.

## 🙏 Acknowledgments

- Built with [Create React App](https://github.com/facebook/create-react-app)
- Styled with [Bootstrap 5](https://getbootstrap.com/)
- React Documentation: [https://reactjs.org/](https://reactjs.org/)

---

**Note**: This project was created as part of a Full Stack Python development learning path, demonstrating React.js fundamentals and modern web development practices.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
