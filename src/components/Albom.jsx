import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import AlbumItem from './AlbumItem';

const Albom = () => {
    const { album, photos, url } = useLoaderData();

  return (
    <div className="album">
      <h1>{album.title}</h1>
      <div className="album-items">
        {photos.map((photo) => (
          <div key={photo.id} className="album-item">
            <AlbumItem id={photo.id} title={photo.title}></AlbumItem>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Albom;
