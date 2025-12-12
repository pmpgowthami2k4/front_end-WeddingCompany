# **Quiz App – Frontend Assignment**

A fully responsive, pixel-perfect quiz interface built based on the provided Figma design.
This project demonstrates strong frontend engineering skills, UI accuracy, animations, and performance-optimized React components.

---

## 🛠 **Tech Stack**

| Technology                      | Purpose                         |
| ------------------------------- | ------------------------------- |
| **React (TypeScript optional)** | UI framework                    |
| **Vite** / CRA                  | Fast dev build tool             |
| **Tailwind CSS**                | Styling + layout                |
| **Framer Motion**               | Smooth transitions & animations |
| **Figma**                       | Pixel-perfect design reference  |
| **CSS Custom Classes**          | Fine-tuned styling & overrides  |

---

## **How to Run Locally**

### **1. Clone the Repository**

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### **2. Install Dependencies**

If you are using npm:

```bash
npm install
```

Or using yarn:

```bash
yarn install
```

### **3. Start Development Server**

```bash
npm run dev
```

The app will be available at:

```
asdfghjk

```

### **4. Build for Production**

```bash
npm run build
```

### **5. Preview Production Build**

```bash
npm run preview
```

---

## **Key Features Implemented**

### **1. Pixel-Perfect UI Matching Figma**

- Correct fonts, sizes, spacing, gradients, rounded borders, shadows.
- Accurate progress bar, options layout, and card styling.

### **2. Decorative Paw + Bubble Graphic**

- Styled exactly like Figma.
- Static placement (no bounce) with precise positioning.

### **3. Smooth Screen Transitions**

- Quiz → Result slides upward with fade-out.
- Result slides in from below.

### **4. Animated Score Count-Up**

- Score smoothly transitions from **0 → Final Score**.
- 60 FPS animation using JavaScript interval logic.

### **5. Quiz Logic**

- Select options per question.
- Navigation with next/previous arrows.
- Submit button only on last question.

### **6. Accessibility**

- Buttons use `aria-pressed`
- High contrast and proper focus states.

### **7. Lightweight & Fast**

- Optimized images
- No unnecessary libraries
- Framer Motion used efficiently

---

## **Time Taken to Develop**

**~6 hours**

---

## 📁 Folder Structure

```
src/
 ├── components/
 │    ├── Quiz.jsx
 │    ├── Result.jsx
 │
 ├── data/
 │    ├── questions.js
 │
 ├── assets/
 │    ├── paw.png
 │    ├── bestofluck.png
 │
 ├── App.jsx
 └── main.jsx
```
