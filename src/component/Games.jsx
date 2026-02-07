
import { useEffect, useState } from "react";

export default function Games() {
  const [query, setQuery] = useState("");
  const [allGames, setAllGames] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
 
  const [visibleCount, setVisibleCount] = useState(12);

  const API_URL = "https://api.allorigins.win/get?url=" + encodeURIComponent("https://www.freetogame.com/api/games");

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("فشل الاتصال بالخادم");
        const data = await res.json();
        const gamesArray = JSON.parse(data.contents);
        
       
        setAllGames(gamesArray.slice(0, 60));
      } catch (err) {
        setError("فشل في جلب البيانات، يرجى التحقق من اتصال الإنترنت.");
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim().length > 0) {
      const filtered = allGames.filter(game => 
        game.title.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    }
  };


  const currentList = query.trim().length > 0 ? results : allGames;
  const displayedGames = currentList.slice(0, visibleCount);


  const loadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  return (
    <div className="games-page">
      <div className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث عن لعبة مجانية... 🔍"
          value={query}
          onChange={handleSearch}
        />
      </div>

      {loading && <p style={{color: 'cyan'}}>Loading Data... ⏳</p>}
      {error && <p className="error" style={{color: 'red'}}>{error}</p>}

      <div className="games-grid">
        {displayedGames.map((game) => (
          <div key={game.id} className="game-card">
            <img src={game.thumbnail} className="game-card-image" alt={game.title} />
            <div className="game-card-body">
              <h3 className="game-title">{game.name || game.title}</h3>
              <div className="game-meta">
                <span>🎮 {game.genre}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      { }
      {!loading && currentList.length > visibleCount && (
        <button 
          onClick={loadMore}
          className="search-button" 
          style={{ display: 'block', margin: '30px auto', width: '200px' }}
        >
          عرض المزيد ➕
        </button>
      )}
    </div>
  );
}