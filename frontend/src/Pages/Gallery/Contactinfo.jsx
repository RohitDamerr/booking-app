import React from 'react'
import pic1Thumb from '../../assets/images/gallery/pic1-thumb.jpg';
import pic1 from '../../assets/images/gallery/pic1.jpg';
import pic2Thumb from '../../assets/images/gallery/pic2-thumb.jpg';
import pic2 from '../../assets/images/gallery/pic2.jpg';
import pic3Thumb from '../../assets/images/gallery/pic3-thumb.jpg';
import pic3 from '../../assets/images/gallery/pic3.jpg';
import pic4Thumb from '../../assets/images/gallery/pic4-thumb.jpg';
import pic4 from '../../assets/images/gallery/pic4.jpg';
import pic5Thumb from '../../assets/images/gallery/pic5-thumb.jpg';
import pic5 from '../../assets/images/gallery/pic5.jpg';
import pic6Thumb from '../../assets/images/gallery/pic6-thumb.jpg';
import pic6 from '../../assets/images/gallery/pic6.jpg';
import pic7Thumb from '../../assets/images/gallery/pic7-thumb.jpg';
import pic7 from '../../assets/images/gallery/pic7.jpg';
import pic8Thumb from '../../assets/images/gallery/pic8-thumb.jpg';
import pic8 from '../../assets/images/gallery/pic8.jpg';
import pic9Thumb from '../../assets/images/gallery/pic9-thumb.jpg';
import pic9 from '../../assets/images/gallery/pic9.jpg';
import pic10Thumb from '../../assets/images/gallery/pic10-thumb.jpg';
import pic10 from '../../assets/images/gallery/pic10.jpg';

const Contactinfo = () => {
  return (
    <section className="gallery-page section-kt">
  <div className="auto-container">
    <div className="row clearfix">
      <div className="masonry">
        <div className="masonry-item">
          <a
            href={pic1}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic1Thumb} alt= {pic1Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic4}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic4Thumb} alt={pic4Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic3}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic3Thumb} alt={pic3Thumb}/>
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic7}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic7Thumb} alt={pic7Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic5}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic5Thumb} alt={pic5Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic6}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic6Thumb} alt={pic6Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic2}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic2Thumb} alt={pic2Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic8}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic8Thumb} alt={pic8Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic9}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic9Thumb} alt={pic9Thumb} />
          </a>
        </div>
        <div className="masonry-item">
          <a
            href={pic10}
            className="fancybox"
            data-fancybox="gallery"
          >
            <img src={pic10Thumb} alt={pic10Thumb} />
          </a>
        </div>
        {/* Add more items as needed */}
      </div>
    </div>
  </div>
</section>

  )
}

export default Contactinfo

