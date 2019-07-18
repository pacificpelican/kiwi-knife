import React, { Component } from "react";

//  Revenuechartrow.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

const Revenuechartrow = ({interVal}) => (
  <div className="dataZone"><span className="revenue-date" key={interVal.value[0].date}>{interVal.value[0].date}</span><span className="revenue-amount" key={interVal.value[0].amount}>{interVal.value[0].amount}</span><span className="revenue-description" key={interVal.value[0].description}>{interVal.value[0].description}</span><span className="revenue-payer" key={interVal.value[0].payer}>{interVal.value[0].payer}</span><span className="revenue-notes" key={interVal.value[0].notes}>{interVal.value[0].notes}</span></div>
 );

export default Revenuechartrow;
 