// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import { useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  // Test API connection
  const testAPI = async () => {
    try {
      const response = await fetch('/api/health')
      const data = await response.json()
      setApiStatus(`API Status: ${data.status}`)
    } catch (error) {
      setApiStatus('API Connection Failed')
    }
  }

  // Test API on component mount
  useState(() => {
    testAPI()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">
            Learning Platform
          </h1>
          <p className="text-gray-600">
            CPU-Optimized Educational Content Processing
          </p>
          <div className="mt-4 p-2 bg-green-100 rounded-lg inline-block">
            <span className="text-green-800">{apiStatus}</span>
            <button 
              onClick={testAPI}
              className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Test API
            </button>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          {/* PDF Upload Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              📄 PDF Processing
            </h3>
            <p className="text-gray-600 mb-4">
              Upload PDFs for text extraction and analysis
            </p>
            <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
              Upload PDF
            </button>
          </div>

          {/* Image OCR Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              🖼️ Handwriting OCR
            </h3>
            <p className="text-gray-600 mb-4">
              Process handwritten notes and images
            </p>
            <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
              Upload Image
            </button>
          </div>

          {/* YouTube Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              🎥 YouTube Transcripts
            </h3>
            <p className="text-gray-600 mb-4">
              Extract transcripts from YouTube videos
            </p>
            <button className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
              Add URL
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            📊 Processing Results
          </h3>
          <div className="text-gray-500 text-center py-8">
            Upload content to see summaries and quizzes here
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
