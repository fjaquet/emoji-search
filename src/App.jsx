import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer";
import Search from "./components/Search";
import data from "../src/assets/emojiList_mar8cs.json";
import Line from "./components/Line";

function App() {
  // console.log(data);

  const limit = 20;
  const [search, setSearch] = useState("");
  const result = [];
  for (const elt of data) {
    if (elt.keywords.includes(search)) {
      result.push(elt);
    }
    if (result.length >= limit) {
      break;
    }
  }

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      <main>
        <div className="container">
          {result.map((elt, index) => (
            <Line
              key={`${index}-${elt.title}`}
              symbol={elt.symbol}
              title={elt.title}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
