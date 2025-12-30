import React from "react";
import { Link } from "react-router-dom";
import menucardCornerLeftTop from "../../assets/images/resource/menucard-corner-left-top.png";
import menucardCornerRightTop from "../../assets/images/resource/menucard-corner-right-top.png";
import menucardCornerLeftBottom from "../../assets/images/resource/menucard-corner-left-bottom.png";
import menucardCornerRightBottom from "../../assets/images/resource/menucard-corner-right-bottom.png";
import appetizers1 from "../../assets/images/resource/appetizers1.jpg";
import maindish1 from "../../assets/images/resource/maindish1.jpg";
import dessert1 from "../../assets/images/resource/dessert1.jpg";

const Menu = () => {
  return (
    <div>
      <section className="menu-card-style-section section-kt">
        <div className="auto-container">
          <div className="menu-card-main">
            {/* menu card corner images */}
            <img
              className="menu-card-corner top-left"
              src={menucardCornerLeftTop}
              alt="menucardCornerLeftTop"
            />
            <img
              className="menu-card-corner top-right"
              src={menucardCornerRightTop}
              alt="menucardCornerRightTop"
            />
            <img
              className="menu-card-corner bottom-left"
              src={menucardCornerLeftBottom}
              alt="menucardCornerLeftBottom"
            />
            <img
              className="menu-card-corner bottom-right"
              src={menucardCornerRightBottom}
              alt="menucardCornerRightBottom"
            />

            {/* menu box */}
            <div className="menu-card-style alternate">
              <div className="row clearfix">
                <div className="image-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="image">
                      <img src={appetizers1} alt="appetizers1" />
                    </div>
                  </div>
                </div>
                <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="title-box">
                      <h4>Appetizers</h4>
                    </div>

                          
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Stuffed Mushrooms</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$25.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            flavorful, filled with panko bread crumbs, pine
                            nuts, parsley, sun-dried tomatoes, and cheese.
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Jalapeno Poppers{" "}
                                <span className="s-info">new</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$29.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Greek yogurt filling instead of a traditional cream
                            cheese one. it's every bit as delicious
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Caprese Skewers</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$45.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Drizzle these colorful skewers with an easy balsamic
                            reduction for a pop of sweet tangy flavor.
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Greek Salad <span className="s-info">NEW</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$50.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Tomatoes, green bell pepper, sliced cucumber onion,
                            olives, and feta cheese.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* menu box */}
            <div className="menu-card-style">
              <div className="row clearfix">
                <div className="image-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="image">
                      <img src={maindish1} alt="maindish1" />
                    </div>
                  </div>
                </div>
                <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="title-box ">
                      <h4>Main Dishes</h4>
                    </div>


                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Roasted Salmon</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$25.50</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Tomatoes, green bell pepper, sliced cucumber onion,
                            olives, and feta cheese.
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Baked Eggplant{" "}
                                <span className="s-info">new</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$40.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Vegetables, cheeses, ground meats, tomato sauce,
                            seasonings and spices
                          </Link>
                        </div>
                      </div>
                    </div>


                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Steamed Crab Legs</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$10.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Typesetting industry lorem Lorem Ipsum is simply
                            dummy text of the priand.
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Skirt Steak <span className="s-info">NEW</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$39.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Vegetables, cheeses, ground meats, tomato sauce,
                            seasonings and spices.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* menu box */}
            <div className="menu-card-style alternate last">
              <div className="row clearfix">
                <div className="image-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="image">
                      <img src={dessert1} alt="dessert1" />
                    </div>
                  </div>
                </div>
                <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                  <div className="inner">
                    <div className="title-box">
                      <h4>Desserts</h4>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Chocolate mousse</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$25.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            flavorful, filled with panko bread crumbs, pine
                            nuts, parsley, sun-dried tomatoes, and cheese.
                          </Link>
                        </div>
                      </div>
                    </div>


                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Pavlova <span className="s-info">new</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$29.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Greek yogurt filling instead of a traditional cream
                            cheese one. it's every bit as delicious
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">Apple crumble</Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$45.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Drizzle these colorful skewers with an easy balsamic
                            reduction for a pop of sweet tangy flavor.
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    <div className="dish-block">
                      <div className="inner-box">
                        <div className="title clearfix">
                          <div className="ttl clearfix">
                            <h6>
                              <Link to="#">
                                Crème Brulee <span className="s-info">NEW</span>
                              </Link>
                            </h6>
                          </div>{" "}
                          <span className="menu-list-line"> </span>
                          <div className="price">
                            <span>$50.00</span>
                          </div>
                        </div>
                        <div className="text desc">
                          <Link to="#">
                            Tomatoes, green bell pepper, sliced cucumber onion,
                            olives, and feta cheese.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;

