import axios from "axios";

export async function GetPictures({ params }) {
  const { id } = params;

  const [albumRes, photosRes] = await Promise.all([
    axios.get(`https://jsonplaceholder.typicode.com/albums/${id}`),
    axios.get(`https://jsonplaceholder.typicode.com/albums/${id}/photos`),
  ]);

  return {
    album: albumRes.data,
    photos: photosRes.data,
  };
}

