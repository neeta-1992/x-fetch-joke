import { useState } from 'react'
import axios from 'axios'

function App() {
    const [joke, setJoke] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const fetchJoke = async () => {
        setLoading(true)
        try {
            const { data } = await axios.get('https://official-joke-api.appspot.com/random_joke')
            setJoke(data)
            setError(null);
        } catch (error) {
            console.error('Failed to fetch joke:', error)
            setError('Could not fetch a joke. Try again.');
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fetch_jock_section">
            <h1>Random Joke</h1>
            <p>Click the button to fetch a fresh one.</p>
            <button onClick={fetchJoke} disabled={loading}>
                {loading ? 'Fetching...' : 'Fetch joke'}
            </button>
            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                    <br />
                    <button onClick={fetchJoke} disabled={loading}>
                        {loading ? 'Fetching...' : 'Try again'}
                    </button>
                </p>
            )}
            {joke && (
                <p>
                    {joke.joke ? joke.joke : `${joke.setup} - ${joke.punchline}`}
                </p>
            )}
        </div>
    )
}

export default App