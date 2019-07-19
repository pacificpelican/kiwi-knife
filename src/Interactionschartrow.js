import React, { Component } from "react";

//  Accountrecievablechartrow.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

const Interactionschartrow = ({interVal}) => (
  <div className="dataZone"><span className="accountrecievable-date" key={interVal.value[0].date}>{interVal.value[0].date}</span><span className="accountrecievable--amount" key={interVal.value[0].audience}>{interVal.value[0].audience}</span><span className="accountrecievable-description" key={interVal.value[0].description}>{interVal.value[0].description}</span><span className="accountrecievable--payee" key={interVal.value[0].estimatedValueAdded}>{interVal.value[0].estimatedValueAdded}</span><span className="accountrecievable-notes" key={interVal.value[0].notes}>{interVal.value[0].notes}</span></div>
 );

export default Interactionschartrow;
