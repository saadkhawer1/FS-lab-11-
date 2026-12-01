# 🚀 Developer Profiles – React Application

A responsive Developer Profiles application built using **React.js and Vite** as part of CS-301L: Full Stack Web Development Lab 11 at Air University Islamabad.

This project demonstrates the fundamentals of React, including JSX, functional components, props, conditional rendering, list rendering, CSS Modules, and responsive styling.

## ✨ Features

- **Developer Profiles:** Displays multiple developer profiles using reusable React components.
- **Reusable Components:** Organized structure using Header, Footer, ProfileCard, SkillList, and ProfileList.
- **Props & Children:** Passes data and content between parent and child components.
- **Conditional Rendering:** Shows developer availability status.
- **Dynamic Skills:** Renders skills dynamically using JavaScript `map()`.
- **Contact Functionality:** Contact buttons trigger an alert with the developer's name.
- **Skill Badges:** Displays developer skills with customizable styling.
- **Responsive Layout:** Uses CSS Grid and media queries for different screen sizes.
- **CSS Modules:** Keeps component styles separate and avoids class name conflicts.

## 🛠️ Technologies Used

- React.js
- Vite
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3
- CSS Modules
- React Developer Tools

## 📂 Project Structure

```text
lab11-profiles/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProfileCard.jsx
│   │   ├── ProfileList.jsx
│   │   ├── SkillList.jsx
│   │   │
│   │   ├── Header.module.css
│   │   ├── ProfileCard.module.css
│   │   └── ProfileList.module.css
│   │
│   ├── data/
│   │   └── profiles.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/saadkhawer1/FS-lab-11-.git
```

### 2. Navigate to the Project Folder

```bash
cd FS-lab-11-/lab11/lab11-profiles
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

The production files are generated inside the `dist` directory.

## 🧩 Component Architecture

The application follows a reusable component-based structure.

```text
App
│
├── Header
│
├── ProfileList
│   │
│   └── ProfileCard
│       │
│       └── SkillList
│
└── Footer
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| App | Main application component |
| Header | Displays application heading |
| Footer | Displays footer and current year |
| ProfileList | Renders the list of developers |
| ProfileCard | Displays individual developer information |
| SkillList | Displays developer skills |

## 📚 React Concepts Practiced

This lab demonstrates the following concepts:

1. JSX and JavaScript expressions.
2. Functional components.
3. Props and destructuring.
4. Default prop values.
5. Children prop.
6. Conditional rendering using ternary operators and logical AND.
7. Rendering lists using `map()`.
8. Unique keys in React lists.
9. Event handling and callback functions.
10. Inline styling in React.
11. CSS Modules.
12. Responsive CSS Grid layouts.
13. React Developer Tools.

## 📝 Learning Outcomes

After completing this lab, I gained practical experience in:

- Understanding React application structure.
- Creating reusable functional components.
- Passing data between components using props.
- Rendering dynamic data from JavaScript arrays.
- Applying conditional rendering.
- Styling React components using CSS Modules.
- Building responsive user interfaces.
- Understanding component relationships using React Developer Tools.

## 👨‍💻 Author

**Muhammad Saad**

BS Computer Science  
Air University Islamabad

**Course:** CS-301L – Full Stack Web Development  
**Lab:** Lab 11 – React Basics, JSX, Components, Props and Styling

---

⭐ Developed as part of the CS-301L Full Stack Web Development Lab.
