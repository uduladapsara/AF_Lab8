import './App.css'
import Greeting from './components/Greeting'
import NavBar from './components/NavBar'

function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <section id="home" className="section">
          <Greeting />
        </section>
      </main>
    </div>
  )
}

export default App
