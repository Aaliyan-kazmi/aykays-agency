import React from "react"

import bodymobile from "../../assets/images/Body.png"
import { FaApple } from "react-icons/fa"
import playgoogle from "../../assets/images/google-play.png"
import Group_half from "../../assets/images/Group-half.png"

import BodyTop from "../../assets/images/BodyTop.png"

export default function JoinFun() {
  return (
    <div className="JoinFun">
      <div className="Custom_container p-0!">
        <div className="Smiles-Today flex gap-5">
          <div className="join_col_1  join_col_012">
            <div className="ReasonSomeOne">
              <h2>Join the Fun Download MyBindle Now!</h2>
              <p>
                Your generosity can change lives every donation brings hope,
                support, and a brighter future. Give today and make a
                difference!
              </p>
              <div className="PlayStore_btn">
                <div className="AppleplayStore">
                  <FaApple size={30} />
                  <div className="AppstoreDownload">
                    <span>Download on the </span>
                    <h4>App Store</h4>
                  </div>
                </div>
                <div className="AppleplayStore">
                  <img src={playgoogle} alt="" />
                  <div className="AppstoreDownload">
                    <span>Download on the </span>
                    <h4>Google play</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="join_col_1 join_col_022">
            <div className="flex items-end  gap-0">
              <div className="Phonefull PhoneHalf">
                <img src={BodyTop} alt="" />
              </div>
              <div className="Phonefull">
                <img src={Group_half} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
