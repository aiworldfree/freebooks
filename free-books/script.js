async function searchBooks() {
  const query = document.getElementById("searchBox").value;
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "Searching...";

  try {
    const res = await fetch(`https://openlibrary.org/search.json?q=${query}`);
    const data = await res.json();

    resultsDiv.innerHTML = "";

    if (data.docs.length === 0) {
      resultsDiv.innerHTML = "No results found.";
      return;
    }

    data.docs.slice(0, 10).forEach(book => {
      const div = document.createElement("div");
      div.className = "book";
      div.innerHTML = `
        <h3>${book.title}</h3>
        <p><strong>Author:</strong> ${book.author_name ? book.author_name.join(", ") : "Unknown"}</p>
        <p><strong>First Published:</strong> ${book.first_publish_year || "N/A"}</p>
        <a href="https://openlibrary.org${book.key}" target="_blank">🔗 View on OpenLibrary</a>
      `;
      resultsDiv.appendChild(div);
    });
  } catch (err) {
    resultsDiv.innerHTML = "Error fetching data.";
    console.error(err);
  }
}