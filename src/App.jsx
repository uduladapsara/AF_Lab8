import './App.css'
import Greeting from './components/Greeting'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Banner from './components/Banner'
import Testimonial from './components/Testimonial'

function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <section id="home" className="section">
          <Greeting />
        </section>

        <Banner message="Build your next idea" ctaText="Get Started" />

        <section className="section cards">
          <Card
            imageUrl="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
            title="Team Collaboration"
            description="Organize tasks, share notes, and ship features faster."
          />
          <Card
            imageUrl="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
            title="Clean Code"
            description="Build components that are easy to reuse and maintain."
          />
          <Card
            imageUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
            title="Creative UI"
            description="Deliver polished interfaces with modern layout tools."
          />
        </section>

        <section className="section actions">
          <h2>Buttons</h2>
          <div className="button-row">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost" size="sm">
              Ghost Small
            </Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <section className="section testimonials" id="contact">
          <h2>What students say</h2>
          <div className="testimonial-grid">
            <Testimonial
              quote="This lab helped me understand reusable components fast."
              name="Arun Patel"
              role="Frontend Student"
              photoUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
            />
            <Testimonial
              quote="The structure is clear and the UI looks professional."
              name="Maya Chen"
              role="UI Designer"
              photoUrl="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
