import './App.css'
import Greeting from './components/Greeting'

function App() {
  return (
    <div className="app">
      <main>
        <section id="home" className="section">
          <Greeting />
        </section>
      </main>
    </div>
  )
}

export default App
