"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { AlbumPreview } from "@/context/MusicContext";
import { AlbumCard } from "@/components/AlbumCard";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic, faStar } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const router = useRouter();

  const [albums, setAlbums] = useState<AlbumPreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [finalSearch, setFinalSearch] = useState<string>("");
  const [cooldown, setCooldown] = useState(false);

  const fetchAlbums = async (search: string) => {
    setLoading(true);
    await api
      .get(`https://itunes.apple.com/search?term=/${search}&entity=album&limit=20`)
      .then((e) => setAlbums(e.data.results))
      .catch((e) => {setError(`Error al obtener los datos: ${e}`);})
      .finally(() => {setLoading(false);});
  };

  useEffect(() => {
    fetchAlbums(finalSearch);
  }, [finalSearch]);

  return (
    <div className="container">
      <div className="upperbanner">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <button
          disabled={cooldown}
          onClick={() => {
            if (cooldown) return;

            setCooldown(true);

            setTimeout(() => {
              setCooldown(false);
            }, 3000);

            setFinalSearch(search);
          }}
        >
          Search
        </button>
        <h1>
          iTunes Search Engine
        </h1>
        <button className="mainbutton" onClick={()=>{router.push("/");}}>
          <FontAwesomeIcon icon={faMusic} />
          Main Menu
        </button>
        <button className="mainbutton" onClick={()=>{router.push("/favourites");}}>
          <FontAwesomeIcon icon={faStar} /> 
          Favoritos
        </button>
      </div>
      {loading && <h2>Loading...</h2>}
      {error && <h3>Error: {error}</h3>}
      {!loading && albums?
        albums.map((e, index) => <AlbumCard album={e.collectionName} artist={e.artistName} image={e.artworkUrl100} id={e.collectionId} key={index}></AlbumCard>) : <h3>Error: Search not Found</h3>}
    </div>
  );
}

export default Home;