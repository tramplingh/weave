# SimpleCalculator

## Brief Description
SimpleCalculator is a lightweight web‑based calculator that performs basic arithmetic operations (addition, subtraction, multiplication, and division). It provides an intuitive user interface built with HTML, CSS, and JavaScript, allowing users to interact via mouse clicks or keyboard shortcuts.

---

## Tech Stack
- **HTML** – Structure of the calculator UI.
- **CSS** – Styling and responsive layout.
- **JavaScript** – Core logic for handling input, calculations, and UI updates.

---

## Setup Instructions
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/simple-calculator.git
   cd simple-calculator
   ```
2. **Open the application**
   - Locate the `index.html` file in the project root.
   - Open it directly in any modern web browser (Chrome, Firefox, Edge, Safari, etc.). No additional server or build steps are required.

---

## Usage Guide
### User Interface
- **Display** – Shows the current expression and result.
- **Buttons** – Digits (0‑9), decimal point, arithmetic operators (`+`, `-`, `*`, `/`), clear (`C`), backspace (`←`), and equals (`=`).

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0`‑`9` | Enter corresponding digit |
| `.` | Decimal point |
| `+`, `-`, `*`, `/` | Arithmetic operators |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last character |
| `Escape` | Clear the entire expression |

### Error Handling
- **Division by zero** – Displays `Error` and clears the expression on the next input.
- **Invalid syntax** – If the expression cannot be evaluated, the calculator shows `Error`.
- The calculator resets automatically after an error when the user starts a new input.

---

## Contribution Guidelines
1. **Fork the repository** on GitHub.
2. **Create a new branch** for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** and ensure the application still works by opening `index.html`.
4. **Commit your changes** with a clear message:
   ```bash
   git commit -m "Add/Update: description of change"
   ```
5. **Push to your fork** and open a **Pull Request** against the `main` branch of the original repository.
6. Please keep code style consistent with the existing files (indentation, naming conventions, etc.).

---

## Screenshots
> *Add screenshots of the calculator UI here.*

![Calculator Screenshot](path/to/screenshot.png)

---

## Live Demo
If a live demo is hosted, replace the placeholder URL below:

[Live Demo of SimpleCalculator](https://your-demo-url.com)

---

## License
This project is licensed under the **MIT License**. See the `LICENSE` file for details.
