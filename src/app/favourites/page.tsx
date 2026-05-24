'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, getAlbumsByID } from "@/lib/api";
import { AlbumDetail, AlbumPreview, useFav } from "@/context/MusicContext";
import { AlbumCard } from "@/components/AlbumCard";
import { AxiosError } from "axios";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompactDisc, faMusic } from "@fortawesome/free-solid-svg-icons";

const Favourites = () => {
  const router = useRouter();
  const { fav, inFav, addFav, delFav } = useFav();

  const [albums, setAlbums] = useState<AlbumDetail[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(()=>{
      setLoading(true);
      getAlbumsByID(fav).then((res)=>{
          setAlbums(res);
      }).catch((e:AxiosError)=>{
          setError(e.message)
      }).finally(()=>{
          setLoading(false);
      })
  },[fav]);

  return (
    <div className="container">
      <div className="upperbanner">
        <h1>
          iTunes Search Engine
        </h1>
        <button className="mainbutton" onClick={()=>{router.push("/");}}>
          <FontAwesomeIcon icon={faMusic} />
          Main Menu
        </button>
        <button className="mainbutton" onClick={()=>{router.push("/albums");}}>
          <FontAwesomeIcon icon={faCompactDisc} /> 
          Albums
        </button>
      </div>
      {loading && <h2>Loading...</h2>}
      {error && <h3>Error: {error}</h3>}
      {!loading && albums?
        albums.map((e, index) => <AlbumCard album={e.collectionName} artist={e.artistName} image={e.artworkUrl100} id={e.collectionId} key={index}></AlbumCard>) : <h3>Error: Search not Found</h3>}
    </div>
  );
}

export default Favourites;