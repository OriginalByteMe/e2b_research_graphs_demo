import { useState } from 'react'

function App() {
  const [topic, setTopic] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (action) => {
    // TODO: Implement API calls to backend
    setLoading(true)
    console.log(`${action} action triggered with topic:`, topic)
    
    // Placeholder for backend integration
    setTimeout(() => {
      setResults({
        action,
        topic,
        message: `TODO: Implement ${action} functionality`
      })
      setLoading(false)
    }, 1000)
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>E2B × LangChain(Gemini) Demo</h1>
      <p>Research, analyze data, and generate charts using AI-powered tools.</p>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="topic" style={{ display: 'block', marginBottom: '8px' }}>
          Research Topic:
        </label>
        <input
          id="topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic to research and analyze..."
          style={{ 
            width: '100%', 
            padding: '12px', 
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => handleSubmit('research')}
          disabled={!topic || loading}
          style={{ 
            marginRight: '10px', 
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: topic && !loading ? 'pointer' : 'not-allowed'
          }}
        >
          {loading ? 'Processing...' : 'Research'}
        </button>
        
        <button
          onClick={() => handleSubmit('analyze')}
          disabled={!topic || loading}
          style={{ 
            marginRight: '10px', 
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: topic && !loading ? 'pointer' : 'not-allowed'
          }}
        >
          {loading ? 'Processing...' : 'Analyze'}
        </button>

        <button
          onClick={() => handleSubmit('charts')}
          disabled={!topic || loading}
          style={{ 
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: topic && !loading ? 'pointer' : 'not-allowed'
          }}
        >
          {loading ? 'Processing...' : 'Charts'}
        </button>
      </div>

      {results && (
        <div style={{ 
          marginTop: '20px', 
          padding: '20px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '4px',
          border: '1px solid #e9ecef'
        }}>
          <h3>Results</h3>
          <p><strong>Action:</strong> {results.action}</p>
          <p><strong>Topic:</strong> {results.topic}</p>
          <p><strong>Status:</strong> {results.message}</p>
          
          {/* TODO: Add sections for displaying */}
          {/* - Research findings */}
          {/* - Analysis results */}
          {/* - Generated charts/visualizations */}
          {/* - Source references */}
        </div>
      )}
    </div>
  )
}

export default App