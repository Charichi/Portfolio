import "./App.css";
import Bio from "./Components/Bio";
import Header from "./Components/Header";

function App() {
  return (
    <>
      <Header />
      <div className="flex flex-col-2 gap-10 items-center justify-center font-mono">
        <div className="flex">
          <Bio />
        </div>
        <div className="flex">
          <h1 className="text-3xl font-bold">Welcome to my portfolio</h1>
        </div>
      </div>
    </>
  );
}

export default App;
