import React from "react"
import Logo from "../../assets/images/Logo.png"

export default function Header() {
  return (
    <div className="Header">
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
    </div>
  )
}
