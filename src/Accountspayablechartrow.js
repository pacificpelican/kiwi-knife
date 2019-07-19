import React, { Component } from "react";

//  Accountspayablechartrow.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

const Accountspayablechartrow = ({interVal}) => (
  <div className="dataZone"><span className="expense-date" key={interVal.value[0].date}>{interVal.value[0].date}</span><span className="expense-amount" key={interVal.value[0].amount}>{interVal.value[0].amount}</span><span className="expense-description" key={interVal.value[0].description}>{interVal.value[0].description}</span><span className="expense-payee" key={interVal.value[0].creditor}>{interVal.value[0].creditor}</span><span className="expense-notes" key={interVal.value[0].notes}>{interVal.value[0].notes}</span></div>
 );

export default Accountspayablechartrow;
 