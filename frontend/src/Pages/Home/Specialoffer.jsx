import React, { useRef, useEffect }  from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import sideimgdish2 from '../../assets/images/resource/sideimg-dish2.png'
import special1 from '../../assets/images/resource/special1.jpg'
import special2 from '../../assets/images/resource/special2.jpg'
import special3 from '../../assets/images/resource/special3.jpg'
import special4 from '../../assets/images/resource/special4.jpg'
import special5 from '../../assets/images/resource/special5.jpg'
import special6 from '../../assets/images/resource/special6.jpg'
import special7 from '../../assets/images/resource/special7.jpg'
import special8 from '../../assets/images/resource/special8.jpg'
import { Navigation } from 'swiper/modules';

  const SpecialOffer = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (
      swiperRef.current &&
      prevRef.current &&
      nextRef.current &&
      swiperRef.current.params.navigation
    ) {
      // @ts-ignore
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      // @ts-ignore
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.destroy();
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <div>
     <section className="special-offer section-kt">
  {/* side image */}
  <div className="side-image specialoffer-img">
    <img src={sideimgdish2} alt="image" title="image" />
  </div>
  {/* background text */}
  <div className="bg-text">special dishes</div>
  <div className="outer-container">
    <div className="auto-container">
      <div className="title-box centered">
        <div className="subtitle">
          <span>Popular</span>
        </div>
        <h2>Special Dishes</h2>
      </div>
      {/* Swiper Slider Start */}
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={30}
        slidesPerView={3}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="dish-gallery-slider"
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 3 },
        }}
      >
        <SwiperSlide>
          <div className="offer-block-two">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special1} alt={special1} />
                </Link>
              </div>
              <div className="cat-name">main dish</div>
              <h5>
                <Link to="/menuone">Greek Salad</Link>
              </h5>
              <div className="text desc">
                flavorful, filled with panko bread crumbs, pine nuts, parsley,
                sun-dried tomatoes.
              </div>
              <div className="price">$39.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two margin-top">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special2} alt={special2} />
                </Link>
              </div>
              <div className="cat-name">desserts</div>
              <h5>
                <Link to="/menutwo">Tokusen Wagyu</Link>
              </h5>
              <div className="text desc">
                Tomatoes, green bell pepper, sliced cucumber onion, olives,
                avocados with crab meat.
              </div>
              <div className="price">$45.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special3} alt={special3}  />
                </Link>
              </div>
              <div className="cat-name">Appetizer</div>
              <h5>
                <Link to="/menuthree">Butternut Pumpkin</Link>
              </h5>
              <div className="text desc">
                Avocados with crab meat, red onion, crab salad stuffed bell
                pepper, Vegetables, cheeses.
              </div>
              <div className="price">$15.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two margin-top">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special4} alt={special4}  />
                </Link>
              </div>
              <div className="cat-name">main dish</div>
              <h5>
                <Link to="/menufour">Opu Fish</Link>
              </h5>
              <div className="text desc">
                Vegetables, cheeses, ground meats, tomato sauce, seasonings. Small
                bites, big flavors.
              </div>
              <div className="price">$12.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special5} alt={special5} />
                </Link>
              </div>
              <div className="cat-name">desserts</div>
              <h5>
                <Link to="/menuone">Greek Salad</Link>
              </h5>
              <div className="text desc">
                flavorful, filled with panko bread crumbs, pine nuts, parsley,
                sun-dried tomatoes.
              </div>
              <div className="price">$39.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two margin-top">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special6} alt={special6} />
                </Link>
              </div>
              <div className="cat-name">Appetizer</div>
              <h5>
                <Link to="/menutwo">Tokusen Wagyu</Link>
              </h5>
              <div className="text desc">
                Tomatoes, green bell pepper, sliced cucumber onion, olives,
                avocados with crab red onion.
              </div>
              <div className="price">$45.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                  <img src={special7} alt={special7}  />
                </Link>
              </div>
              <div className="cat-name">main dish</div>
              <h5>
                <Link to="/menuthree">Butternut Pumpkin</Link>
              </h5>
              <div className="text desc">
                Vegetables, cheeses, ground meats, tomato sauce, seasonings. Small
                bites, big flavors.
              </div>
              <div className="price">$15.00</div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="offer-block-two margin-top">
            <div className="inner-box">
              <div className="image">
                <Link to="#">
                <img src={special8} alt={special8} />
                </Link>
              </div>
              <div className="cat-name">desserts</div>
              <h5>
              <Link to="/menufour">Opu Fish</Link>
              </h5>
              <div className="text desc">
                flavorful, filled with panko bread crumbs, pine nuts, parsley,
                sun-dried tomatoes.
              </div>
              <div className="price">$12.00</div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
      {/* Swiper Slider End */}
      <div className="owl-nav">
        <button type="button" role="presentation" className="owl-prev" ref={prevRef}>
          <span className="icon fa-light fa-angle-left" />
        </button>
        <button type="button" role="presentation" className="owl-next" ref={nextRef}>
          <span className="icon fa-light fa-angle-right" />
        </button>
      </div>
      <div className="lower-link-box text-center">
        <Link to="/menuone" className="theme-btn btn-style-two clearfix">
          <span className="btn-wrap">
            <span className="text-one">view menu</span>
            <span className="text-two">view menu</span>
          </span>
        </Link>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

export default SpecialOffer
