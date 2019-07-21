import React, { Component } from "react";
import Link from "next/link";

//  miler.js starter ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Textframe from "./textframe";

import convertDate from "./convert-date";

import Orgname from "./Orgname";

import saveobjecttodatabaseshallow from "./saveobjecttodatabaseshallow";
import checkDB from "./rundblookup";

const defaultDate = convertDate();

const locatorScale = 10000000;

const getDOMtext = function(inpSel="span#orgName") {
  let elem = document.querySelector(inpSel);
  let dataset = elem.textContent;
  
  return dataset;
}

export default class Timer extends Component {
  state = {
    Ok: true,
    amountdate: defaultDate,
    amount: "",
    desc: "",
    payer: "",
    notes: ``,
    dest: "",
    emb: "",
    roundTrip: true,
    notes: "null",
    org: "lovebirdsconsulting",
    rate: "",
    shouldAR: false,
    prospect: null,
    prospectsArray: [],
    seconds: 0
  };

  constructor(props) {
    super(props);
    this.handleSubmitMilage = this.handleSubmitMilage.bind(this);
    this.updateAmount = this.updateAmount.bind(this);
    this.updateDate = this.updateDate.bind(this);
    this.updateDescription = this.updateDescription.bind(this);
    this.updateDest = this.updateDest.bind(this);
    this.updateEmb = this.updateEmb.bind(this);
    this.updateRate = this.updateRate.bind(this);
    this.updateARstatus = this.updateARstatus.bind(this);

    this.tick = this.tick.bind(this);
    this.stopTimerCount = this.stopTimerCount.bind(this);
    this.startTimerCount = this.startTimerCount.bind(this);
  }

  handleSubmitMilage(event) {
    console.log(
      "Time sheet data: " +
        this.state.amount +
        " date: " +
        this.state.amountdate +
        " description: " +
        this.state.desc
    );

    event.preventDefault();

    // _collection.insertOne({
    //   timeWorked: ctx.params.total,
    //   date: ctx.params.paydate,
    //   stakeholder: ctx.params.dest,
    //   description: ctx.params.desc,
    //   notes: ctx.params.notes,
    //   rate: ctx.params.rate,
    //   org: ctx.params.org,
    //   clientID: ctx.params.clientid,
    //   locator: Math.floor(Math.random() * locatorScale + 1)
    // });

    let dataObj = Object.assign({}, {
      date: this.state.amountdate,
      rate: this.state.rate,
      stakeholder: this.state.emb,
      description: this.state.desc,
      timeWorked: this.state.amount,
      clientID: this.state.prospect,
      notes: this.state.dest,
      org: this.state.org,
      locator: Math.floor(Math.random() * locatorScale + 1)
    }); //  0 value

    saveobjecttodatabaseshallow([{...dataObj}], 'timesheet', 'seisdb');

    // let dest =
    //   "/api/1/addtime/amount/" +
    //   this.state.amount +
    //   "/date/" +
    //   this.state.amountdate +
    //   "/client/" +
    //   this.state.emb +
    //   "/description/" +
    //   this.state.desc +
    //   "/notes/" +
    //   this.state.dest +
    //   "/org/" +
    //   this.state.org +
    //   "/rate/" +
    //   this.state.rate +
    //   "/clientid/" +
    //   this.state.prospect;
    // let that = this;

    console.log("amount: " + this.state.amount);
    console.log("rate: " + this.state.rate);

    let total = Number(Number(this.state.amount) * Number(this.state.rate));

    // fetch(dest, {})
    //   .then(function(response) {
    //     if (response.ok) {
    //       console.log("response ok");
    //       return response.json();
    //     }
    //     throw new Error("Network did not respond.");
    //     return response.blob();
    //   })
    //   .then(function(myReturn) {
    //     console.log(myReturn);

        // let dest2 =
        //   "/api/1/addreceivable/amount/" +
        //   total +
        //   "/date/" +
        //   that.state.amountdate +
        //   "/payee/" +
        //   that.state.emb +
        //   "/description/" +
        //   that.state.desc +
        //   "/notes/" +
        //   that.state.dest +
        //   "/org/" +
        //   that.state.org +
        //   "/client/" +
        //   that.state.prospect;
    //     //    /api/1/addreceivable/amount/:total/date/:paydate/payee/:payee/description/:desc/notes/:notes/org/:org

    let dataObj_2 = Object.assign({}, {
      amount: total,
      date: this.state.amountdate,
      debtor: this.state.emb,
      description: this.state.desc,
      notes: this.state.dest,
      org: this.state.org,
      clientID: this.state.prospect,
      locator: Math.floor(Math.random() * locatorScale + 1)
    }); //  0 value

        console.log("shouldAR is " + this.state.shouldAR);
        if (this.state.shouldAR === true) {
          console.log("SAVING A/R");
          saveobjecttodatabaseshallow([{...dataObj_2}], 'receivables', 'seisdb');
          // fetch(dest2, {})
          //   .then(function(response) {
          //     if (response.ok) {
          //       console.log("response ok");
          //       return response.json();
          //     }
          //     throw new Error("Network did not respond.");
          //     return response.blob();
          //   })
          //   .then(function(myReturn) {
          //     console.log(myReturn);
          //   });
        }

  }
  updateAmount(event) {
    console.log("updated amount value: " + event.target.value);
    this.setState({ amount: event.target.value });
  }
  updateDate(event) {
    console.log("updated date value: " + event.target.value);
    this.setState({ amountdate: event.target.value });
  }
  updateDescription(event) {
    console.log("updated description value: " + event.target.value);
    this.setState({ desc: event.target.value });
  }
  updateDest(event) {
    console.log("updated destination value: " + event.target.value);
    this.setState({ dest: event.target.value });
  }
  updateEmb(event) {
    console.log("updated embarkment point value: " + event.target.value);
    this.setState({ emb: event.target.value });
  }
  updateRate(event) {
    this.setState({ rate: event.target.value });
    console.log("updated rate value: " + event.target.rate);
  }
  updateARstatus(event) {
    console.log("running updateARstatus");
    const target = event.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;

    console.log("shouldAR is " + value);
    this.setState({
      shouldAR: value
    });
  }
  updateNOW = (event) => {
    console.log("updated p value: " + event.target.value);
    this.setState({ prospect: event.target.value });
  }

  tick() {
    this.setState(prevState => ({
      seconds: prevState.seconds + 1
    }));
  }

  startTimerCount() {
    this.interval = setInterval(() => this.tick(), 1000);
  }

  stopTimerCount(event) {
    let hours = Number(this.state.seconds / 60 / 60);
    this.setState(prevState => ({
      amount: hours,
      seconds: 0
    }));
    console.log("updated amount value: " + event.target.value);

    let inpSel = "#seconds-timer-view";
    let elem = document.querySelector(inpSel);
    elem.textContent = `done`;
  }

  UNSAFE_componentWillMount() {}

  doLookup(type= "clients") {
    let dbResult = checkDB(type, 'seisdb');
    console.log('ran checkDB');
    console.log(dbResult);
    

    this.setState({ prospectsArray: dbResult.reverse() });

    return dbResult;
  }

  componentDidMount() {
    this.doLookup();
    this.setState({ org: getDOMtext() });
    // let that = this;
    // let dest = "api/1/getclients/org/lovebirdsconsulting/limit/1000";
    // fetch(dest, {})
    //   .then(function(response) {
    //     if (response.ok) {
    //       console.log("response ok");
    //       console.log(response.json);
    //       for (var e in response.json) {
    //         console.log(e.toString());
    //       }
    //       console.log(response.text);
    //       return response.json();
    //     }
    //     throw new Error("Network did not respond.");
    //     return response.blob();
    //   })
    //   .then(function(myReturn) {
    //     console.log(myReturn);
    //     that.setState({ prospectsArray: myReturn });
    //     
    //   });
  }

  render() {
    return (
      <div id="picker">
        <div className="pear-content">
          <section id="snapshot">
            <Textframe notData="9" />
            <div className="apple-picker-content">apple-picker _ Time Sheet Entry </div>
            <header id="timer-section">
              <section id="timer-readout">
                <span id="seconds-timer-view">{this.state.seconds}</span>
              </section>
              <section id="timer-buttons">
                <button id="timerOn" onClick={this.startTimerCount}>
                  Timer On
                </button>
                <button id="timerOff" onClick={this.stopTimerCount}>
                  Timer Off
                </button>
              </section>
            </header>
            <h2 id="snapshot">Enter Time Sheet Data</h2>
            <form onSubmit={this.handleSubmitMilage} id="expense">
              <section className="milage-form">
                <span className="input-span">Hours: </span>
                <input
                  required
                  id="input-amount"
                  value={this.state.amount}
                  onChange={this.updateAmount}
                />
              </section>
              <section className="milage-form">
                <span className="input-span">Date: </span>
                <input
                  required
                  type="date"
                  id="input-date"
                  value={this.state.amountdate}
                  onChange={this.updateDate}
                />
              </section>
              <section className="milage-form">
                <span className="input-span">Notes: </span>
                <input
                  required
                  id="input-notes"
                  value={this.state.dest}
                  onChange={this.updateDest}
                />
              </section>
              <section className="milage-form">
                <span className="input-span">Stakeholder: </span>
                <input
                  required
                  id="input-emb"
                  value={this.state.emb}
                  onChange={this.updateEmb}
                />
              </section>
              <section className="milage-form">
                <span className="input-span">Description: </span>
                <input
                  required
                  id="input-description"
                  value={this.state.desc}
                  onChange={this.updateDescription}
                />
              </section>
              <section className="milage-form">
                <span className="input-span">Rate (hourly $): </span>
                <input
                  required
                  id="input-description"
                  value={this.state.rate}
                  onChange={this.updateRate}
                />
              </section>
              <section>
                <span>Create A/R?</span>
                <input
                  name="isGoing"
                  type="checkbox"
                  checked={this.state.shouldAR}
                  onChange={this.updateARstatus}
                />
              </section>
              <section className="expense-form" id="dropdown">
                <span className="input-span">
                  Client:
                  <select value={this.state.prospect} onChange={this.updateNOW}>
                    <option value={null}>none</option>
                    {this.state.prospectsArray.map(function(interVal) {
                      console.log(
                        "interVal.value[0].client: " + interVal.value[0].client
                      );
                      return (
                        <option value={interVal.value[0].locator}>
                          {interVal.value[0].client} {interVal.value[0].date}
                        </option>
                      );
                    })}
                  </select>
                </span>
              </section>
              <section className="milage-form">
                <span className="input-span" />
                <input type="submit" value="add time" id="submit-miles" />
              </section>
            </form>
            <Orgname />
          </section>
        </div>
        <style jsx>{`
          div.pear-content {
            font-family: "Hack", "Fira Code", "Menlo", monospace;
          }
          span#seconds-timer-view {
            margin-right: 4vw;
          }
          section.milage-form span.input-span {
            background-color: #eff4fc;
            display: inline-block;
            width: 135px;
          }
          section.milage-form input,
          section.milage-form select {
            margin-left: 12px;
          }
          header#timer-section {
            margin-left: 100px;
          }
          section#timer-readout {
            font-size: 36px;
          }
        `}</style>
      </div>
    );
  }
}
