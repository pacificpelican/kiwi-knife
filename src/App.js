import React from 'react';
import { Router } from "@reach/router";

import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

import AllTabs from "./Tabs";
import Edit from "./Edit";

function App() {
  return (
    <React.Fragment>
      <Router>                         
        <AllTabs path="/"/>                
        <Objectbrowser path="Objectbrowser" />
        <Desk path="Desk" />
        <Spiral path="Spiral" />
        <Spiralviewer path="Spiralviewer" />
        <Edit path="Edit/:tuple/:val/:store/:table/:objprop" />
        <Edit path="Edit" />
        {/* <Edit path="Edit" /> 
        <Edit path="edit">     //  "/dashboard"
          <Edit path=":tupleId"/>     //  "/dashboard/:reportId"
          <Invoices path="invoices"/>    //  "/dashboard/invoices"
          <Team path="team"/>            //  "/dashboard/team" 
        </Edit> */}
      </Router>
      <style jsx global>{`
         
        `}</style>
    </React.Fragment>
  );
}

export default App;
