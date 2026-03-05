import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer";
import Search from "./components/Search";
import data from "../src/assets/emojiList_mar8cs.json";
import Line from "./components/Line";

const searchEmojis = (query, list, limit) => {
  const result = [];
  const regex = new RegExp(query.trim(), "i");
  for (const elt of list) {
    if (elt.keywords.match(regex) || elt.title.match(regex)) {
      result.push(elt);
    }
    if (result.length >= limit) {
      break;
    }
  }
  return result;
};

function App() {
  const limit = 20;
  const [search, setSearch] = useState("");

  const emojis = searchEmojis(search, data, limit);

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      <main>
        <div className="container">
          {emojis.map((elt) => (
            <Line key={elt.title} symbol={elt.symbol} title={elt.title} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
