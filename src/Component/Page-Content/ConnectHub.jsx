import React from "react"
import Group_3 from "../../assets/images/Group-3.png"

export default function ConnectHub() {
  return (
    <div className="ConnectHub">
      <div className="flex gap-2 conction_001">
        <div className="ConnectHub_Col_1">
          <div className="mobileImage">
            <img src={Group_3} alt="" />
          </div>
        </div>
        <div className="ConnectHub_Col_1">
          <div className="">
            <div className="Click_Sparks_Title">
              <h2>Where Every Click Sparks a Connection!</h2>
              <p>
                A small act of kindness today can create a lifetime of impact
                for someone in need. Give from the heart and change a life!
              </p>
            </div>
            <ul>
              <li className="Short_Video">
                <div className="chat_heading">
                  <span>🎥</span>
                  <h2> Short Videos & Reels</h2>
                </div>
                <p className="chat_para">
                  Share engaging, bite-sized content that keeps everyone
                  entertained.
                </p>
              </li>
              <li className="Short_Video">
                <div className="chat_heading">
                  <span>🔔 </span>
                  <h2> Smart Notifications</h2>
                </div>
                <p className="chat_para">
                  Stay updated on what matters without the noise.
                </p>
              </li>
              <li className="Short_Video">
                <div className="chat_heading">
                  <span>👥</span>
                  <h2> Interest-Based Communities</h2>
                </div>
                <p className="chat_para">
                  Join groups and discussions that match your passion.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
