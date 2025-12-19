# Terminal Portfolio Architecture & Documentation

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Terminal.jsx                         │
│          (Main Interactive Terminal Component)          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐  ┌──────────────────────────────┐ │
│  │  Boot Sequence   │  │  Command Processing Layer    │ │
│  │  - Initialize    │  │  - parseCommand()            │ │
│  │  - Boot messages │  │  - handleCommand()           │ │
│  │  - Set isBooted  │  │  - executeCommand()          │ │
│  └──────────────────┘  └──────────────────────────────┘ │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────────────────┐ │
│  │  Custom Hooks    │  │  Config & Data               │ │
│  │  - useTyping     │  │  - portfolio.js              │ │
│  │  - useHistory    │  │  - Central data store        │ │
│  └──────────────────┘  └──────────────────────────────┘ │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────────────────┐ │
│  │  Utilities       │  │  Features                    │ │
│  │  - Sound Effects │  │  - Typing Animation          │ │
│  │  - Analytics     │  │  - Command Autocomplete      │ │
│  │  - Command Parse │  │  - Theme Toggle              │ │
│  └──────────────────┘  └──────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│           CSS Modules & Styling                         │
│  - Dark/Light Mode with Terminal Green (#00ff55)       │
│  - Responsive Design (Desktop, Tablet, Mobile)         │
│  - Animations (Typing, Cursor Blink, Line Slide)       │
└─────────────────────────────────────────────────────────┘
```

## 📁 File-by-File Breakdown

### **Core Components**

#### `src/components/Terminal.jsx` (Main Component)

-   **Purpose**: Renders the interactive terminal interface
-   **State Management**:
    -   `lines`: Array of terminal output lines
    -   `input`: Current user input
    -   `isBooted`: Boot sequence completion flag
    -   `isDarkMode`: Theme toggle state
    -   `suggestion`: Autocomplete suggestion text
-   **Key Functions**:
    -   `performBootSequence()`: Animated startup sequence
    -   `executeCommand()`: Process user commands
    -   `handleInputChange()`: Input tracking and autocomplete
    -   `handleKeyDown()`: Keyboard event handling
    -   `toggleTheme()`: Dark/light mode switching
-   **Keyboard Support**:
    -   Enter: Execute command
    -   Tab: Autocomplete
    -   ↑↓: Command history navigation
    -   Ctrl+C: Clear input

### **Configuration**

#### `src/config/portfolio.js` (Data Hub) ⭐

```
├── personal
│   ├── name
│   ├── tagline
│   ├── location
│   └── age
├── about
├── skills (categorized)
├── projects (with highlights)
├── experience
├── social (links)
├── theme (colors)
├── features (toggles)
├── bootMessages
└── commands (definitions)
```

**Key Point**: This is the ONLY file users need to edit for customization!

### **Utilities**

#### `src/utils/commandHandlers.js`

-   **Exports**: `handleCommand(command, args)`
-   **Functionality**: Routes commands and generates output
-   **Commands Implemented**:
    -   `help`: List all commands
    -   `about`: Display bio
    -   `skills`: Show skills by category
    -   `projects`: List/detail view of projects
    -   `experience`: Work history
    -   `socials`/`contact`: Social links
    -   `resume`: Resume link handler
    -   `whoami`: User profile
    -   `theme`: Theme information
    -   Default: Error for unknown commands

#### `src/utils/commandParser.js`

-   **Functions**:
    -   `parseCommand(input)`: Break input into command + args
    -   `getAvailableCommands()`: Return valid command list
    -   `autocompleteCommand(input)`: Suggest completions
-   **Returns**: Object with `{raw, command, args, fullInput}`

#### `src/utils/soundEffects.js`

-   **Web Audio API**: Generates sounds programmatically
-   **Sound Types**:
    -   `playBeep()`: 800Hz sine wave, 100ms
    -   `playSuccess()`: C-E-G ascending notes (523-784 Hz)
    -   `playError()`: 200Hz square wave buzz
    -   `playKeypress()`: 150Hz brief click, 50ms
-   **Error Handling**: Graceful fallback if audio unavailable

#### `src/utils/analytics.js`

-   **Storage**: Browser localStorage (key: `portfolio_analytics`)
-   **Tracked Data**:
    -   `visitCount`: Number of visits
    -   `commandsExecuted`: Command usage frequency
    -   `firstVisit`: ISO timestamp
    -   `lastVisit`: ISO timestamp
-   **Functions**:
    -   `initAnalytics()`: Initialize tracking
    -   `trackCommand(command)`: Log command execution
    -   `getAnalytics()`: Retrieve analytics data

#### `src/utils/typingAnimation.js`

-   **Functions**:
    -   `simulateTyping(text, callback, speed)`: Async text typing
    -   `getTypingDelay(text, speed)`: Calculate total duration
-   **Used by**: Hooks for smooth character-by-character display

### **Custom Hooks**

#### `src/hooks/useTypingAnimation.js`

```javascript
const { displayedText, isTyping, startTyping, reset } =
    useTypingAnimation(speed);
```

-   **State**: Manages displayed text and typing state
-   **Methods**: Async typing simulation with configurable speed
-   **Used in**: Terminal component for output animation (optional enhancement)

#### `src/hooks/useCommandHistory.js`

```javascript
const {
    history,
    addCommand,
    getPreviousCommand,
    getNextCommand,
    clearHistory,
} = useCommandHistory();
```

-   **Features**: Maintains command history FIFO structure
-   **Navigation**: Arrow keys move through history
-   **Index Management**: Tracks current position in history

### **Styling**

#### `src/styles/Terminal.module.css`

-   **Module Scoped**: All classes are locally scoped
-   **Theme Colors**:
    -   Dark: `#0a0e27` background, `#e0e0e0` text
    -   Light: `#f5f5f5` background, `#1a1a1a` text
    -   Accent: `#00ff55` (terminal green)
-   **Animations**:
    -   `slideIn`: Line entry animation (0.3s)
    -   `blink`: Cursor blinking (1s cycle)
-   **Responsive Breakpoints**:
    -   768px: Tablet adjustments
    -   480px: Mobile optimizations
-   **Scrollbar Styling**: Custom green scrollbar

### **Global Styles**

#### `src/App.css`

-   **Purpose**: Root element styling
-   **Content**: Minimal global setup, Component-specific CSS

#### `src/index.css`

-   **Root Variables**: Font family, colors, rendering hints
-   **Body Reset**: Remove default margins, set full viewport height
-   **Base Typography**: Monospace fonts for terminal aesthetic

#### `src/main.jsx`

-   **Entry Point**: React app initialization
-   **Renders**: `<App />` into `#root` with StrictMode

## 🔄 Data Flow Diagram

```
User Input (Keyboard)
       │
       ▼
┌──────────────────────┐
│ handleKeyDown()      │
├──────────────────────┤
│ - TAB → Autocomplete │
│ - Enter → Execute    │
│ - ↑↓ → History       │
│ - Ctrl+C → Clear     │
└──────────────────────┘
       │
       ▼
┌──────────────────────┐
│ parseCommand()       │
├──────────────────────┤
│ Split input into     │
│ command + args       │
└──────────────────────┘
       │
       ▼
┌──────────────────────┐
│ handleCommand()      │
├──────────────────────┤
│ Route to handler     │
│ Generate output      │
└──────────────────────┘
       │
       ▼
┌──────────────────────┐
│ Add to lines[]       │
├──────────────────────┤
│ - Command line       │
│ - Output line        │
│ - Error/Success      │
└──────────────────────┘
       │
       ▼
┌──────────────────────┐
│ Render Terminal      │
├──────────────────────┤
│ Display all lines    │
│ Scroll to bottom     │
└──────────────────────┘
```

## 🎮 Command Processing Flow

```
Input: "projects 1"
   │
   ├─ parseCommand()
   │  └─> {command: "projects", args: ["1"]}
   │
   ├─ handleCommand("projects", ["1"])
   │  ├─ Find project with id 1
   │  ├─ Check for errors
   │  └─> Generate formatted output
   │
   ├─ Add lines to state
   │  ├─ {type: "command", text: "projects 1"}
   │  └─ {type: "success", text: project details}
   │
   └─ Render updated lines
```

## 🎨 Theme System

### Color Scheme Structure

```javascript
theme: {
  // Terminal Green (Default)
  accentColor: '#00ff55',
  accentGlow: 'rgba(0, 255, 85, 0.67)',

  // Dark Mode
  darkBg: '#0a0e27',
  darkText: '#e0e0e0',

  // Light Mode
  lightBg: '#f5f5f5',
  lightText: '#1a1a1a',

  // Status Colors
  successColor: '#00ff55',
  errorColor: '#ff3333',
  warningColor: '#ffaa00',
  infoColor: '#00aaff',
}
```

### Mode Switching

```
isDarkMode = true
   │
   ▼
terminalContainer.lightMode class removed
All colors use theme.darkBg, theme.darkText
   │
   ▼
isDarkMode = false
   │
   ▼
terminalContainer.lightMode class added
CSS switches to light mode colors automatically
```

## 🔐 Security Considerations

### Implemented

-   ✅ No external API calls required
-   ✅ All data stored locally
-   ✅ No localStorage sensitive data
-   ✅ Input sanitization via text handling
-   ✅ No eval() or dynamic code execution

### Best Practices

-   Keep resume links secured
-   Sanitize social links
-   Use environment variables for sensitive URLs
-   Consider CSP headers in production

## 📊 State Management Strategy

### Terminal Component State:

```javascript
- lines: []              // Output history
- input: ""             // Current input
- isBooted: false       // Initialization flag
- isDarkMode: true      // Theme state
- suggestion: ""        // Autocomplete suggestion
```

### Hook State:

```javascript
// useCommandHistory
- history: []           // Command history
- historyIndex: -1      // Current position

// useTypingAnimation
- displayedText: ""     // Partially typed text
- isTyping: false       // Animation state
```

## 🚀 Performance Optimizations

### Current Optimizations:

1. **CSS Modules**: Scoped styling, no global conflicts
2. **useCallback Hooks**: Memoized event handlers
3. **Lazy Rendering**: Lines added incrementally
4. **Vite**: Native ES modules, fast HMR
5. **Production Build**: Minified, tree-shaken

### Potential Enhancements:

```javascript
// Virtualization for 1000+ lines
import { FixedSizeList as List } from 'react-window'

// Command memoization
const memoizedHandlers = useMemo(() => ({...}), [deps])

// Code splitting
const TerminalHistory = lazy(() => import('./TerminalHistory'))
```

## 🧪 Testing Strategy

### Manual Testing Checklist:

-   [ ] All 11 commands execute correctly
-   [ ] Command history navigation (↑↓) works
-   [ ] TAB autocomplete triggers properly
-   [ ] Sound effects play (if enabled)
-   [ ] Theme toggle switches colors
-   [ ] Responsive design on 3+ screen sizes
-   [ ] No console errors
-   [ ] Analytics tracking works
-   [ ] Links open correctly

### Automated Testing (Optional):

```javascript
// Example: Jest + React Testing Library
test("help command displays all commands", () => {
    render(<Terminal />);
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByText(/available commands/i)).toBeInTheDocument();
});
```

## 📈 Future Enhancement Ideas

1. **Command Aliases**: `ls` → `projects`, `cd` → `projects`
2. **Command Arguments**: `projects --filter java`
3. **Search/Filter**: `skills --search python`
4. **Nested Commands**: Multi-level command structure
5. **File System Simulation**: Virtual fs with `cd`, `ls`, `cat`
6. **Matrix Rain Effect**: Easter egg on specific commands
7. **Real Resume PDF**: Fetch and display in terminal
8. **GitHub Integration**: Live project stats from API
9. **Terminal Size Config**: Adjustable terminal dimensions
10. **Color Themes**: Multiple preset themes (Matrix, Dracula, etc.)

## 📚 Code Quality Standards

### Current Standards:

-   ✅ JSDoc comments on all functions
-   ✅ Descriptive variable names
-   ✅ Consistent formatting (2-space indent)
-   ✅ No console.logs in production
-   ✅ Error boundaries implemented
-   ✅ Accessibility considerations (keyboard nav)

### Maintained in Code:

```javascript
/**
 * Function description
 * @param {type} paramName - Description
 * @returns {type} Description
 */
function exampleFunction(paramName) {
    // Clear logic with comments for non-obvious parts
}
```

---

**This architecture ensures maintainability, scalability, and ease of customization for future enhancements!** 🚀
