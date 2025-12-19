import React from "react"

export default function Our_App() {
  return (
    <div className="Our_App">
      <div className="FeaturesSection">
        <div className="sectionTitle">
          <h2>How to Install Our App</h2>
          <h4>
            Getting started is quick and easy! Follow these simple steps to
            install and start using MyBindle today.
          </h4>
        </div>

        <div className="feature_count">
          <div className="counting flex justify-between">
            <h2>01</h2>
            <h2>02</h2>
            <h2>03</h2>
          </div>
          <div className="installApp flex justify-between">
            <div className="installApp-col_1">
              <h3>Download </h3>
              <h6>Open Play Store or App Store</h6>
            </div>
            <div className="installApp-col_1">
              <h3>Install App </h3>
              <h6>The app will install automatically.</h6>
            </div>
            <div className="installApp-col_1">
              <h3>Ready to Use</h3>
              <h6>Sign up or log in to start exploring!</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
