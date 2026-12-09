import "./App.scss";
import Articles from "./components/Articles/Articles";
import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Features from "./components/Features/Features";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Nav from "./components/Nav/Nav";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Features />
      <Articles />
      <Footer />
    </>
  );
}

export default App;
