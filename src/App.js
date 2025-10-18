import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import NewsCard from './components/NewsCard';
import './App.css';

const API_KEY = '7d00f78078a9493c9ab4e8b952cf6471'; 
const PAGE_SIZE = 10;

function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchNews = useCallback(async (searchQuery, pageNum = 1) => {
    if (!searchQuery) return;
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `https://newsapi.org/v2/everything?q=${searchQuery}&pageSize=${PAGE_SIZE}&page=${pageNum}&apiKey=${API_KEY}`
      );

      if (pageNum === 1) {
        setArticles(response.data.articles);
      } else {
        setArticles((prev) => [...prev, ...response.data.articles]);
      }

      setTotalResults(response.data.totalResults);
    } catch (err) {
      setError('Failed to fetch news. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    fetchNews(query, 1);
  }, [query, fetchNews]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchNews(query, nextPage);
  };

  return (
    <div className="App">
      <h1>News Search</h1>
      <SearchBar onSearch={setQuery} />

      {loading && <p>Loading news...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && articles.length === 0 && query && <p>No results found.</p>}

      <div className="news-grid">
        {articles.map((article, idx) => (
          <NewsCard key={idx} article={article} />
        ))}
      </div>

      {articles.length > 0 && articles.length < totalResults && (
        <button className="load-more" onClick={loadMore}>
          Load More
        </button>
      )}
    </div>
  );
}

export default App;
