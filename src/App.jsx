const { useState } = require('react')
const { add } = require('./stringCalculator.js')
require('./App.css')

function App() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const handleCalculate = () => {
    try {
      setError('')
      const sum = add(input)
      setResult(`Sum: ${sum}`)
    } catch (err) {
      setError(err.message)
      setResult('')
    }
  }

  const handleClear = () => {
    setInput('')
    setResult('')
    setError('')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Incubyte String Calculator</h1>
        <p>Enter numbers separated by commas, newlines, or custom delimiters</p>
      </header>
      
      <main className="calculator-container">
        <div className="input-section">
          <label htmlFor="numbers-input" className="input-label">
            Numbers Input:
          </label>
          <textarea
            id="numbers-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter numbers (e.g., 1,2,3 or 1\n2,3 or //;\n1;2)"
            className="numbers-textarea"
            rows="6"
          />
        </div>

        <div className="button-section">
          <button 
            onClick={handleCalculate}
            className="calculate-btn"
            disabled={!input.trim()}
          >
            Calculate Sum
          </button>
          <button 
            onClick={handleClear}
            className="clear-btn"
          >
            Clear
          </button>
        </div>

        <div className="result-section">
          {result && (
            <div className="result success">
              {result}
            </div>
          )}
          {error && (
            <div className="result error">
              Error: {error}
            </div>
          )}
        </div>

        <div className="examples-section">
          <h3>Examples:</h3>
          <ul>
            <li><code>1,2,3</code> → 6</li>
            <li><code>1\n2,3</code> → 6</li>
            <li><code>//;\n1;2</code> → 3</li>
            <li><code>//|\n1|2|3</code> → 6</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

export default App
