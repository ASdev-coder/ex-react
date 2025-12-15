import React, { useState } from 'react';

const AlbumItem = ({id, title}) => {

    const [isVisible, setIsVisible] = useState(false);

    return (
      <>
        <img
          src={`https://picsum.photos/seed/${id}/150`}
          alt={title}
        />
        <button onClick={() => setIsVisible(!isVisible)}>Watch</button>
        {isVisible && <p>{title}</p>}
      </>
    );
}

export default AlbumItem;
