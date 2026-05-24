"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompactDisc, faStar } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();

  return (
    <div className="main">
      <h1>
        iTunes Search Engine
      </h1>
      <button className="mainbutton" onClick={()=>{router.push("/albums");}}>
        <FontAwesomeIcon icon={faCompactDisc} />
        Albums
      </button>
      <button className="mainbutton" onClick={()=>{router.push("/favourites");}}>
        <FontAwesomeIcon icon={faStar} /> 
        Favoritos
      </button>
    </div>
  );
}
