# Incubyte String Calculator TDD Kata

A React + Vite web application implementing the **Incubyte String Calculator TDD Kata** using functional programming principles.

## Features

The application implements a string calculator function `add(input: string): number` that:

- ✅ Returns 0 for an empty string
- ✅ Returns the number if only one number is provided
- ✅ Returns the sum for comma-separated numbers (e.g., "1,2" → 3)
- ✅ Handles newlines as delimiters (e.g., "1\n2,3" → 6)
- ✅ Supports custom delimiters in the format `//[delimiter]\n[numbers...]` (e.g., "//;\n1;2" → 3)
- ✅ Throws an exception with message `negative numbers not allowed <list>` if negatives are included

## Project Structure

```
├── src/
│   ├── stringCalculator.js      # Main calculator function
│   ├── stringCalculator.test.js # Jest tests
│   ├── App.jsx                  # React component
│   ├── App.css                  # Styling
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── babel.config.js             # Babel configuration for Jest
└── index.html                  # HTML template
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

#### Development Mode
```bash
npm run dev
```
This will start the development server at `http://localhost:5173`

#### Production Build
```bash
npm run build
npm run preview
```

### Running Tests

```bash
npm test
```

## Usage Examples

### Basic Operations
- `""` → 0
- `"1"` → 1
- `"1,2"` → 3
- `"1,2,3"` → 6

### Newline Delimiters
- `"1\n2,3"` → 6
- `"1\n2\n3"` → 6

### Custom Delimiters
- `"//;\n1;2"` → 3
- `"//|\n1|2|3"` → 6
- `"//.\n1.2.3.4"` → 10

### Error Handling
- `"-1"` → Error: "negative numbers not allowed -1"
- `"1,-2"` → Error: "negative numbers not allowed -2"

## Technical Implementation

### Functional Programming Approach
- No classes used - pure functions only
- Immutable data handling
- Functional composition patterns

### Testing Strategy
- Comprehensive Jest test suite
- Test-driven development approach
- Edge case coverage
- Error scenario testing

### UI Features
- Modern, responsive design
- Real-time input validation
- Clear error messaging
- Example demonstrations
- Mobile-friendly interface

## Technologies Used

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite
- **Testing**: Jest with jsdom environment
- **Styling**: CSS3 with modern design principles
- **Transpilation**: Babel for Jest compatibility

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is open source and available under the MIT License.
