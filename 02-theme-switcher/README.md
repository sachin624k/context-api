# React Theme Switcher using Context API

A simple React project demonstrating how to manage **Light/Dark Theme** globally using **Context API** without passing props manually.

This project focuses on understanding Context API flow, state management, and connecting React logic with Tailwind CSS dark mode.

---

## Features

- 🌞 Light Mode
- 🌙 Dark Mode
- Global theme management using Context API
- Custom Hook (`useTheme`)
- Tailwind CSS class based dark mode
- No prop drilling

---

## 🛠️ Tech Stack

- React.js
- Context API
- React Hooks
  - useState
  - useEffect
  - useContext
- Tailwind CSS

---

## Project Structure

```bash
src
│
├── components
│   ├── Card.jsx
│   └── ThemeBtn.jsx
│
├── contexts
│   └── theme.js
│
├── App.jsx
└── index.css
```

---

## How It Works

### 1. Create Theme Context

`theme.js` creates global storage for:

- current theme
- dark mode function
- light mode function

```js
createContext({
  themeMode: "light",
  darkTheme: () => {},
  lightTheme: () => {},
});
```

---

### 2. Provide Data Globally

`App.jsx` stores the actual theme state.

```js
const [themeMode, setThemeMode] = useState("light");
```

Theme values are shared using:

```jsx
<ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
```

Now every component can access theme data.

---

### 3. Access Context using Custom Hook

Instead of writing:

```js
useContext(ThemeContext);
```

we use:

```js
const { themeMode, darkTheme, lightTheme } = useTheme();
```

This keeps components clean.

---

### 4. Toggle Theme

When button is clicked:

```text
ThemeBtn
   ↓
darkTheme() / lightTheme()
   ↓
updates state
   ↓
changes html class
   ↓
Tailwind dark mode applies
```

---

## Complete Flow

```text
User Clicks Toggle
        ↓
ThemeBtn.jsx
        ↓
Context Function Runs
        ↓
State Updates in App.jsx
        ↓
<html class="dark">
        ↓
Tailwind dark: classes activate
        ↓
UI Theme Changes
```

---

## What I Learned

- How Context API avoids prop drilling
- How to create custom hooks
- Managing global state
- Connecting React state with UI changes
- Theme switching logic

---

## Run Project

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

A small project to understand React Context API fundamentals.
