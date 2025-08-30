const React = require('react')
const ReactDOM = require('react-dom/client')
const App = require('./App.jsx')
require('./index.css')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
