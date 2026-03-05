const Search = ({ search, setSearch }) => {
  //   const [search, setSearch] = useState("");

  const handleChangeSearch = (event) => {
    setSearch(event.target.value);
  };

  return (
    <header>
      <h1>😎 EmojiSearch 😎</h1>
      <input
        type="text"
        name="search"
        id="search"
        placeholder="What emoji are you looking for ?"
        value={search}
        onChange={handleChangeSearch}
      />
    </header>
  );
};

export default Search;
