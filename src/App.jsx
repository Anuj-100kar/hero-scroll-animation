import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Hero />
      
      {/* Extra scroll space */}
      <section className="h-[200vh] bg-black"></section>
    </>
  );
}

export default App;