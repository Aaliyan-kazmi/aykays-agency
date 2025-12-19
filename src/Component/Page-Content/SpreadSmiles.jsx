import React from "react"

import bodymobile from "../../assets/images/Body.png"

import iPhone_14 from "../../assets/images/iPhone-14.png"

export default function SpreadSmiles() {
  return (
    <div className="SpreadSmiles">
      <div className="Custom_container p-0!">
        <div className="Smiles-Today flex gap-5">
          <div className="Smiles-Today-col_1">
            <div className="ReasonSomeOne">
              <h2>
                Be the Reason
                <br /> Someone Smiles Today!
              </h2>
              <p>
                Your generosity can change lives every donation brings hope,
                support, and a brighter future. Give today and make a
                difference!
              </p>
              <button class="GetStart">Get Start</button>
            </div>
            <div className="bottomMobile">
              <div className="iphone-image">
                <img src={iPhone_14} alt="" />
              </div>
            </div>
          </div>
          <div className="Smiles-Today-col_2">
            <div className="phoneBody">
              <img src={bodymobile} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
