import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';

const AlbomLibrary = () => {

    const alboms = useLoaderData();

    return (
      <div className="library">
        <h1>Library of Alboms</h1>
        <div className="alboms">
          {alboms.map((albom) => (
            <Link style={{"text-decoration": "none"}} to={`alboms/${albom.id}`}>
              <div className='albom-title'>{albom.title}</div>
            </Link>
          ))}
        </div>
      </div>
    );
}

export default AlbomLibrary;
