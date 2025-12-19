import React from "react"
import Header from "./Header"
import Image_Placeholder from "../../assets/images/Image-Placeholder.png"

export default function HeroSection() {
  return (
    <div className="herosection">
      <div className="Custom_container ">
        <Header />
        <div className="main_hero">
          <div className="row_set">
            <div className="hero_left">
              <div>
                <div className="heroHeading">
                  <h1>Stay Connected</h1>
                  <h1>Stay Social </h1>
                  <h1>stay You!</h1>
                  <h3 className="headingset">
                    Stay Connected Stay Social stay You!
                  </h3>
                </div>
                <p className="text-hero">
                  A place where friendships grow, communities thrive, and
                  moments turn into unforgettable experiences. Whether you're
                  looking to reconnect with old friends, build new
                  relationships, or share what matters most to you – MyBindle is
                  your home on the internet.
                </p>
                <button className="GetStart">Get Start</button>
              </div>
            </div>
            <div className="hero_left">
              <div className="hero_img_area">
                <div className="Image_Placeholder">
                  <img src={Image_Placeholder} alt="" />
                </div>
                <div className="Side_message connection_Fire">
                  <span>🔥</span>Seamless Connections
                </div>
                <div className="Side_message  Explore_world">
                  <span>🌎 </span>Discover & Explore
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
