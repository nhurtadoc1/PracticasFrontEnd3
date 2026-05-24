"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useFav } from "@/context/MusicContext";
import "./style.css";

export const AlbumCard = (params: {album: string, artist: string, image: string, id: number}) => {

    const router = useRouter();
    const URL = "/albums/" + params.id.toString();
    const { inFav, addFav, delFav } = useFav();

    return(
        <div className="whole">
            <button className="button" onClick={()=>{router.push(URL);}}>
                <img src={params.image} width="64" height="64"></img>
                <div className="text">
                    <span><b>{params.album}</b></span>
                    <span>{params.artist}</span>
                </div>
            </button>
            <button className={inFav(params.id) ? "fav active" : "fav inactive"} onClick={()=>{
                if(!addFav(params.id)) {
                    delFav(params.id);
                }
            }}>
                <FontAwesomeIcon icon={faStar}/> 
            </button>
        </div>
    )
}