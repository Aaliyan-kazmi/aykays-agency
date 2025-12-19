import React from "react"
import HeroSection from "./Header/HeroSection"
import FeaturesSection from "./Page-Content/FeaturesSection"
import ConnectHub from "./Page-Content/ConnectHub"
import Our_App from "./Page-Content/Our_App"
import SpreadSmiles from "./Page-Content/SpreadSmiles"
import UserFeedback from "./Page-Content/UserFeedback"
import JoinFun from "./Page-Content/JoinFun"

export default function Mybindle() {
  return (
    <div className="Mybindle">
      <HeroSection />
      <div className="Custom_container">
        <FeaturesSection />
        <ConnectHub />
        <Our_App />
      </div>
      <SpreadSmiles />
      <div className="Custom_container">
        <UserFeedback />
      </div>
      <JoinFun />
    </div>
  )
}
