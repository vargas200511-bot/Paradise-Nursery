import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import ConferenceEvent from "./components/ConferenceEvent";

function App() {
  const [showVenue, setShowVenue] = useState(false);

  const handleGetStarted = () => {
    setShowVenue(true);
  };

  return (
    <>
      {!showVenue ? (
        <LandingPage onGetStarted={handleGetStarted} />
      ) : (
        <ConferenceEvent />
      )}
    </>
  );
}

export default App;
