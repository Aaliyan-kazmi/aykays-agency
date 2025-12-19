import React, { use, useState } from "react"
import { FaStar } from "react-icons/fa"
import Avatar from "../../assets/images/Avatar.png"

export default function UserFeedback() {
  const [expandHeight, setExpandHeight] = useState(false)
  return (
    <div className="UserFeedback">
      <div className="UserFeedback_title">
        <h2>What Our Users Say</h2>
      </div>

      <div
        className={`User-Reviews  ${
          expandHeight ? "expandSettle " : "ReviewsOverlay"
        }`}>
        <div className="flex justify-between flex-wrap">
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
          <div className="User-Reviews_col">
            <div className="Five_Star">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p>
              This platform changed the way I stay in touch with my friends and
              family. The interface is smooth, and I love how easy it is to
              share my moments!
            </p>
            <div className="userName flex items-center gap-5">
              <img src={Avatar} alt="" className="userImage" />
              <div className="UserTitle">
                <h2>Emily R</h2>
                <span>USA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ShowMore">
        <button
          className="ShowMore"
          onClick={() => setExpandHeight(!expandHeight)}>
          {expandHeight ? " Show Less" : "Show More"}
        </button>
      </div>
    </div>
  )
}
