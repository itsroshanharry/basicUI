import React from 'react';
import heroBanner from '../assets/images/hero-banner.jpg';
import gallery1 from '../assets/images/gallery1.jpg';
import gallery2 from '../assets/images/gallery2.jpg';
import profilePic from '../assets/images/profile-pic.jpg';
import background from '../assets/images/background.jpg';

const ImageGallery = () => {
  const images = [heroBanner, gallery1, gallery2, profilePic, background];
  
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px'}}>
      {images.map((img, index) => (
        <img 
          key={index} 
          src={img} 
          alt={`Gallery ${index}`}
          style={{width: '100%', height: 'auto'}}
        />
      ))}
    </div>
  );
};

export default ImageGallery;