import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FadeIn from './gsap_examples/FadeIn';
import ScaleRotation from './gsap_examples/ScaleRotation';
import Stagger from './gsap_examples/Stagger';
import Timeline from './gsap_examples/Timeline';
import ScrollTriggerExample from './gsap_examples/ScrollTrigger';
import PathMovement from './gsap_examples/PathMovement';
import TextReveal from './gsap_examples/TextReveal';
import FlipCard from './gsap_examples/FlipCard';
import Parallax from './gsap_examples/Parallax';
import Keyframes from './gsap_examples/Keyframes';
import './App.css';

function Home() {
  const examples = [
    { path: '/fade-in', name: 'Fade In' },
    { path: '/scale-rotation', name: 'Scale & Rotation' },
    { path: '/stagger', name: 'Stagger' },
    { path: '/timeline', name: 'Timeline' },
    { path: '/scroll-trigger', name: 'Scroll Trigger' },
    { path: '/path-movement', name: 'Path Movement' },
    { path: '/text-reveal', name: 'Text Reveal' },
    { path: '/flip-card', name: 'Flip Card' },
    { path: '/parallax', name: 'Parallax' },
    { path: '/keyframes', name: 'Keyframes' },
  ];

  return (
    <div className="home-container">
      <h1>GSAP Animation Examples</h1>
      <ul className="example-list">
        {examples.map((ex) => (
          <li key={ex.path}>
            <Link to={ex.path}>{ex.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
          <Link to="/">Home</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fade-in" element={<FadeIn />} />
          <Route path="/scale-rotation" element={<ScaleRotation />} />
          <Route path="/stagger" element={<Stagger />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/scroll-trigger" element={<ScrollTriggerExample />} />
          <Route path="/path-movement" element={<PathMovement />} />
          <Route path="/text-reveal" element={<TextReveal />} />
          <Route path="/flip-card" element={<FlipCard />} />
          <Route path="/parallax" element={<Parallax />} />
          <Route path="/keyframes" element={<Keyframes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
