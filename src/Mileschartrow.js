import React, { Component } from "react";

//  Mileschartrow.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

const Mileschartrow = ({interVal}) => (
  <div className="dataZone"><span className="miles-date" key={interVal.value[0].date}>{interVal.value[0].date}</span><span className="miles-amount" key={interVal.value[0].miles}>{interVal.value[0].miles}</span><span className="miles-description" key={interVal.value[0].description}>{interVal.value[0].description}</span><span className="expense-payee" key={interVal.value[0].destination}>{interVal.value[0].destination}</span><span className="miles-notes" key={interVal.value[0].notes}>{interVal.value[0].notes}</span></div>
 );

export default Mileschartrow;
 