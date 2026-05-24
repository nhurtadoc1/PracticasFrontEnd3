import { AlbumDetailVector, AlbumPreview } from "@/context/MusicContext";
import axios from "axios";

export const api = axios.create({
    baseURL: "https://itunes.apple.com/",
    timeout: 5000
})

export const getAlbumByID = async (id: string) => {
    const response = await api.get<AlbumDetailVector>(`lookup?id=${id}`);
    return response.data.results[0];
};

export const getAlbumsByID = async (ids: number[]) => {
    const responses = await Promise.all(
        ids.map(async (id) => {
            const response = await api.get<AlbumDetailVector>(
                `lookup?id=${id}`
            );

            return response.data.results[0];
        })
    );

    return responses;
};