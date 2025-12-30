import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import menuImage1 from '../../assets/images/resource/menu-image-1.png'
import menuImage2 from '../../assets/images/resource/menu-image-2.png'
import menuImage3 from '../../assets/images/resource/menu-image-3.png'
import menuImage4 from '../../assets/images/resource/menu-image-4.png'
import menuImage5 from '../../assets/images/resource/menu-image-5.png'
import menuImage6 from '../../assets/images/resource/menu-image-6.png'
import menuImage7 from '../../assets/images/resource/menu-image-7.png'
import menuImage8 from '../../assets/images/resource/menu-image-8.png'
import menuImage9 from '../../assets/images/resource/menu-image-9.png'
import menuImage10 from '../../assets/images/resource/menu-image-10.png'
import menuImage11 from '../../assets/images/resource/menu-image-11.png'
import menuImage12 from '../../assets/images/resource/menu-image-12.png'
import drink1 from '../../assets/images/resource/drink-1.png'
import drink2 from '../../assets/images/resource/drink-2.png'
import drink3 from '../../assets/images/resource/drink-3.png'
import drink4 from '../../assets/images/resource/drink-4.png'
import menus1 from '../../assets/images/resource/menus-1.jpg'
import menus2 from '../../assets/images/resource/menus-2.jpg'
import menusDesert from '../../assets/images/resource/menus-desert.jpg'
import menusWine from '../../assets/images/resource/menus-wine.jpg'
import menutitlebadge from '../../assets/images/resource/menu-title-badge.svg'
const Menusec = () => {
    const [activeTab, setActiveTab] = useState('tab-1')

    const handleTabClick = (tabId) => {
        setActiveTab(tabId)
    }

    return (
        <div>
            <section className="menu-section section-kt">
                <div className="auto-container">
                    <div className="title-box centered">
                        <div className="title-badge">
                            {" "}
                            <img
                                src={menutitlebadge}
                                alt={menutitlebadge}
                                title={menutitlebadge}
                            />{" "}
                        </div>
                        <h2>Delicious Selections</h2>
                    </div>

                    <div className="tabs-box menu-tabs">
                        <div className="buttons">
                            <ul className="tab-buttons clearfix">
                                <li
                                    className={`tab-btn ${activeTab === 'tab-1' ? 'active-btn' : ''}`}
                                    onClick={() => handleTabClick('tab-1')}
                                >
                                    <span>Starter</span>
                                </li>
                                <li
                                    className={`tab-btn ${activeTab === 'tab-2' ? 'active-btn' : ''}`}
                                    onClick={() => handleTabClick('tab-2')}
                                >
                                    <span>Main Dishes</span>
                                </li>
                                <li
                                    className={`tab-btn ${activeTab === 'tab-3' ? 'active-btn' : ''}`}
                                    onClick={() => handleTabClick('tab-3')}
                                >
                                    <span>Desserts</span>
                                </li>
                                <li
                                    className={`tab-btn ${activeTab === 'tab-4' ? 'active-btn' : ''}`}
                                    onClick={() => handleTabClick('tab-4')}
                                >
                                    <span>WINES</span>
                                </li>
                            </ul>
                        </div>
                        <div className="tabs-content">
                            {/* Tab 1 */}
                            <div className={`tab ${activeTab === 'tab-1' ? 'active-tab' : ''}`} id="tab-1">
                                <div className="row clearfix">
                                    <div className="menu-col col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                        <div className="inner">
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage1}
                                                                alt="menuImage1"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Stuffed Mushrooms</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$25.50</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            flavorful, filled with panko bread crumbs, pine nuts,
                                                            parsley, sun-dried tomatoes, and cheese.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage2}
                                                                alt="menuImage2"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">
                                                                    Jalapeno Poppers <span className="s-info">New</span>
                                                                </Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$40.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Greek yogurt filling instead of a traditional cream
                                                            cheese one.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage3}
                                                                alt="menuImage3"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Caprese Skewers</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Drizzle these colorful skewers with an easy balsamic for
                                                            a pop of sweet flavor.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage4}
                                                                alt="menuImage4"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Greek Salad</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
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
                                    <div className="menu-col img-col col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                        <div className="inner">
                                            <div className="image">
                                                <img src={menus1} alt="menus1" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Tab 2 */}
                            <div className={`tab ${activeTab === 'tab-2' ? 'active-tab' : ''}`} id="tab-2">
                                <div className="row clearfix">
                                    <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage5}
                                                                alt="menuImage5"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Greek Salad</Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage6}
                                                                alt="menuImage6"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">
                                                                    Lasagne <span className="s-info">SEASONAL</span>
                                                                </Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage7}
                                                                alt="menuImage7"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Butternut Pumpkin</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage8}
                                                                alt="menuImage8"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Butternut Pumpkin</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="menu-col img-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            <div className="image">
                                                <img src={menus2} alt="menus2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Tab 3 */}
                            <div className={`tab ${activeTab === 'tab-3' ? 'active-tab' : ''}`} id="tab-3">
                                <div className="row clearfix">
                                    <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage9}
                                                                alt="menuImage9"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Chocolate mousse</Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage10}
                                                                alt="menuImage10"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">
                                                                    Pavlova <span className="s-info">new</span>
                                                                </Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage11}
                                                                alt="menuImage11"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Apple crumble</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img
                                                                src={menuImage12}
                                                                alt="menuImage12"
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Crème BrUlEe</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="menu-col img-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            <div className="image">
                                                <img src={menusDesert} alt="menusDesert" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Tab 4 */}
                            <div className={`tab ${activeTab === 'tab-4' ? 'active-tab' : ''}`} id="tab-4">
                                <div className="row clearfix">
                                    <div className="menu-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img src={drink1} alt="drink1" />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Black Wine</Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img src={drink2} alt="drink2" />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">
                                                                    La Marca <span className="s-info">SEASONAL</span>
                                                                </Link>
                                                            </h6>
                                                        </div>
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
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img src={drink3} alt="drink3" />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Crawford Sauvignon</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Block */}
                                            <div className="dish-block">
                                                <div className="inner-box">
                                                    <div className="dish-image">
                                                        <Link to="#">
                                                            <img src={drink4} alt="drink4" />
                                                        </Link>
                                                    </div>
                                                    <div className="title clearfix">
                                                        <div className="ttl clearfix">
                                                            <h6>
                                                                <Link to="#">Vineyard Cabernet</Link>
                                                            </h6>
                                                        </div>
                                                        <span className="menu-list-line"> </span>
                                                        <div className="price">
                                                            <span>$10.00</span>
                                                        </div>
                                                    </div>
                                                    <div className="text desc">
                                                        <Link to="#">
                                                            Typesetting industry lorem Lorem Ipsum is simply dummy
                                                            text of the priand.
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="menu-col img-col col-lg-6 col-md-12 col-sm-12">
                                        <div className="inner">
                                            <div className="image">
                                                <img src={menusWine} alt="menusWine" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="open-timing">
                        <div className="hours">
                            During winter daily from <span className="theme_color">7:00 pm</span> to{' '}
                            <span className="theme_color">9:00 pm</span>
                        </div>
                        <div className="link-box">
                            <Link to="/menuone" className="theme-btn btn-style-two clearfix">
                                <span className="btn-wrap">
                                    <span className="text-one">view all menu</span>
                                    <span className="text-two">view all menu</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Menusec
