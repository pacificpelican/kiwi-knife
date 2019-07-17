import React, { Component } from "react";

//  Expensechartrow.js ReactJS 16.3+ component for kiwi-knife
//  by Dan McKeown http://danmckeown.info copyright 2019

const Expensechartrow = ({interVal}) => (
  <div className="dataZone"><span className="expense-date">{interVal.value[0].date}</span><span className="expense-amount">{interVal.value[0].amount}</span><span className="expense-description">{interVal.value[0].description}</span><span className="expense-payee">{interVal.value[0].payee}</span><span className="expense-notes">{interVal.value[0].notes}</span></div>
 );

export default Expensechartrow;
 