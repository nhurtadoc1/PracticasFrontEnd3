'use client';
import { getAlbumByID } from "@/lib/api"
import { AlbumDetail } from "@/context/MusicContext";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./style.css";

const CountryPage = () => {

  const { id } = useParams();
  const router = useRouter();

  const [album, setAlbum] = useState<AlbumDetail|null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(()=>{
      setLoading(true);
      getAlbumByID(String(id)).then((res)=>{
          setAlbum(res);
      }).catch((e:AxiosError)=>{
          setError(e.message)
      }).finally(()=>{
          setLoading(false);
      })
  },[id]);

  return (
      <div className="countrycard">
          <h1>Album Details</h1>
          {!album && loading && <h1>Loading...</h1>}
          {album &&
          (<div className="whole">
              <img src={album.artworkUrl100}></img>
              <div className="text">
                <p><b>Name: </b>{album.collectionName}</p>
                <p><b>Artist: </b>{album.artistName}</p>
                <p><b>Country: </b>{album.country}</p>
                <p><b>Release Date: </b>{album.releaseDate}</p>
                <button className="countrycardbutton" onClick={()=>{router.back();}}>Return</button>
              </div>
          </div>)}
          {error && <h2>{error}</h2>}
      </div>
  )
};

export default CountryPage;