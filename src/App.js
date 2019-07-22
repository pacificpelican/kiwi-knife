import React from 'react';
import { Router } from "@reach/router";

import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

import AllTabs from "./Tabs";

function App() {
  return (
    <React.Fragment>
      <Router>                         
        <AllTabs path="/"/>                
        <Objectbrowser path="Objectbrowser" />
        <Desk path="Desk" />
        <Spiral path="Spiral" />
        <Spiralviewer path="Spiralviewer" />
      </Router>
      <style jsx global>{`
         
        `}</style>
    </React.Fragment>
  );
}

export default App;
