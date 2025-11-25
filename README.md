# 📝 NoteFlow

A modern, feature-rich notepad application built with vanilla HTML, CSS, and JavaScript. NoteFlow combines powerful text editing capabilities with a stunning dark-themed UI featuring glassmorphism effects and smooth animations.

![NoteFlow Demo](demo/notepad_demo.webp)

## ✨ Features

### 📝 Core Text Editing
- **Rich text area** with monospace font support
- **Real-time statistics** - Word count and character count
- **Line numbers** with synchronized scrolling (toggleable)
- **Word wrap** toggle for better text viewing
- **Spell check** with enable/disable option
- **Auto-focus** on page load

### 💾 File Operations
- **New Document** - Create fresh documents (Ctrl+N)
- **Open File** - Load existing files (Ctrl+O)
  - Supports: `.txt`, `.md`, `.js`, `.html`, `.css`, `.json`
- **Save** - Download current document (Ctrl+S)
- **Save As** - Download with custom filename
- **Auto-save** - Optional automatic saving to localStorage (every 30 seconds)
- **Unsaved changes warning** - Prevents accidental data loss

### 🎨 Customization
- **Font Family Selection**:
  - Fira Code (monospace)
  - Inter (sans-serif)
  - Courier New (monospace)
  - Georgia (serif)
  - Arial (sans-serif)
- **Font Size Adjustment** - Range from 8px to 48px
- **Persistent preferences** - Settings saved to localStorage

### 🔍 Find & Replace
- **Find functionality** - Search text with "Find Next" navigation
- **Replace** - Replace individual occurrences
- **Replace All** - Bulk replace with occurrence count
- **Modal interface** - Clean, focused search experience

### ⌨️ Keyboard Shortcuts
- **Ctrl/Cmd + S** - Save file
- **Ctrl/Cmd + N** - New document
- **Ctrl/Cmd + O** - Open file
- **Ctrl/Cmd + F** - Find & replace
- **Escape** - Close modals

### 🎨 Premium UI Design
- **Dark theme** with vibrant gradients
- **Glassmorphism effects** with backdrop blur
- **Smooth animations** and transitions
- **Custom scrollbars** styled to match the theme
- **Responsive design** - Works on desktop and mobile
- **Fullscreen mode** - Distraction-free writing

## 🚀 Quick Start

### Option 1: Direct Usage (No Installation)
Simply open `index.html` in any modern web browser:

```bash
# Clone the repository
git clone https://github.com/christodwise/NoteFlow.git
cd NoteFlow

# Open in browser
open index.html  # macOS
# or
xdg-open index.html  # Linux
# or double-click index.html in Windows
```

### Option 2: Using Docker

```bash
# Build the Docker image
docker build -t noteflow .

# Run the container
docker run -d -p 8080:80 noteflow

# Access at http://localhost:8080
```

### Option 3: Local Web Server

```bash
# Using Python 3
python3 -m http.server 8080

# Using Node.js (with http-server)
npx http-server -p 8080

# Access at http://localhost:8080
```

## 📁 Project Structure

```
NoteFlow/
├── index.html          # Main HTML structure
├── style.css           # Complete design system and styling
├── app.js              # Application logic and features
├── README.md           # This file
├── Dockerfile          # Docker configuration
└── demo/               # Demo recordings and screenshots
    └── notepad_demo.gif
```

## 🎯 Usage Guide

### Getting Started
1. Open the application in your browser
2. Start typing immediately - the editor is auto-focused
3. Your work is automatically saved to localStorage

### File Operations
- **New**: Click "📄 New" or press `Ctrl+N`
- **Open**: Click "📂 Open" or press `Ctrl+O`, then select a file
- **Save**: Click "💾 Save" or press `Ctrl+S` to download
- **Save As**: Click "💾 Save As" to specify a custom filename

### Customization
1. Click "⚙️ Settings" to access preferences
2. Enable auto-save for automatic localStorage backups
3. Toggle spell check as needed
4. Use font family dropdown to change editor font
5. Adjust font size with the number input (8-48px)

### Find & Replace
1. Click "🔍 Find" or press `Ctrl+F`
2. Enter search term in "Find" field
3. Use "Find Next" to navigate matches
4. Enter replacement text and use "Replace" or "Replace All"
5. Press `Escape` to close the modal

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, gradients, animations
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Google Fonts** - Inter & Fira Code
- **localStorage API** - Data persistence
- **File API** - File operations

## 🎨 Design Features

- **Color Palette**: Deep blues and purples with cyan accents
- **Typography**: Inter for UI, Fira Code for editor
- **Effects**: Glassmorphism with backdrop blur
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-friendly layout

## 🌟 Key Highlights

- ✅ **Zero Dependencies** - Pure HTML, CSS, and JavaScript
- ✅ **Lightweight** - Fast loading and execution
- ✅ **Privacy-Focused** - All data stays local (localStorage)
- ✅ **Cross-Platform** - Works on any modern browser
- ✅ **Offline-Ready** - No internet connection required
- ✅ **Open Source** - Free to use and modify

## 🔧 Browser Compatibility

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 💡 Future Enhancements

Potential features for future versions:
- Light/dark theme toggle
- Markdown preview mode
- Syntax highlighting for code
- Export to PDF
- Cloud sync integration
- Collaborative editing
- Version history
- Custom themes

## 👨‍💻 Author

**Christo D Wise**

- GitHub: [@christodwise](https://github.com/christodwise)

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

**Made with ❤️ using vanilla JavaScript**
