"use client"
import { createContext, ReactNode, useContext, useState } from "react";

export type AlbumPreview = {
    collectionId: number;
    artistName: string;
    collectionName: string;
    artworkUrl100: string;
}

export type AlbumDetail = {
    collectionId: number;
    artistName: string;
    collectionName: string;
    artworkUrl100: string;
    country: string;
    releaseDate: string;
}

export type AlbumDetailVector = {
    resultCount: number,
    results: [{
        collectionId: number;
        artistName: string;
        collectionName: string;
        artworkUrl100: string;
        country: string;
        releaseDate: string;
    }];
}

//----------

type FavContextType = {
    fav: number[],
    inFav: (id: number) => boolean;
    addFav: (id: number) => boolean;
    delFav: (id: number) => boolean;
}

const FavContext = createContext<FavContextType|null>(null);

export const FavProvider = ({children} : {children: ReactNode}) => {
    const [fav, setFav] = useState<number[]>([]);

    const inFav = (id: number) => {
        return fav.includes(id);
    }

    const addFav = (id: number) => {
        if(!inFav(id)) {
            setFav([...fav, id]);
            return true;
        }
        return false;
    };

    const delFav = (id: number) => {
        if(inFav(id)) {
            setFav(fav.filter(x => x !== id));
            return true;
        }
        return false;
    };

    return(
        <FavContext.Provider value={{fav, inFav, addFav, delFav}}>
            {children}
        </FavContext.Provider>
    )
}

export const useFav = () => {
    const context = useContext(FavContext);

    if(!context) {
        throw new Error("tsx out of fav context");
    }

    return context;
}