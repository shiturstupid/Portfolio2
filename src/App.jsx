import ContactForm from './components/ContactForm/ContactForm';
import FeedbackWall from './components/FeedbackWall/FeedbackWall';
import ThemeToggle from './components/ThemeToggle';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';
import './App.css'; // Make sure this includes the positioning styles

function App() {
  return (
    <div className="App">
      <div className="theme-toggle-wrapper">
        <ThemeToggle />
      </div>
      <Footer/>
      <About />
      <Projects />
      <FeedbackWall />
      <ContactForm />
    </div>
  );
}

export default App;

