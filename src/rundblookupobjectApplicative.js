const loki = require("lokijs");
const convertObj = require("object-array-converter");
  
  export default function rundblookup(dbOBJ, db = 'accountsdb', tupleByLocator) {
    var apiDataDB = {};
 
    const AccountsDB = new loki("__dirname" + "/db/" + db + ".json", {
      env: 'BROWSER'
    });
    console.log(dbOBJ.toString());
    const theParam = dbOBJ.toString();
    //let newData = req.params.newdata;

    const that = this;
    let retArr = new Array();
    AccountsDB.loadDatabase({}, function() {
      let _collection = AccountsDB.getCollection(theParam);

      if (!_collection) {
        console.log("Collection %s does not exist. Creating ... 🎮", theParam);
        _collection = AccountsDB.addCollection(theParam);
      } else {
        console.log("collection " + theParam + " exists");
      }

    //  let retData = _collection.find();

    //  let tuple = req.params.tuple;

      console.log("looking for tuple with locator " + tupleByLocator);
      // console.log(_collection.data);
      // let retData = _collection.findObject({
      //   'debtor': 'JDC'
      // });

      let retObject = {};
      let retData = _collection.find();
      console.log(retData);
      //console.log(newData);
      retData.forEach(function(el){
        console.log(el[0]);
        console.log(el[0].invoiceLocator);
        if (el[0].invoiceLocator === Number(tupleByLocator)) {
          retObject = el[0];
        }
      })
      apiDataDB = retObject;

      let respObj = Object.assign({}, apiDataDB);
      let respArr = convertObj.toArray(respObj);
      
    //  that.setState({ dbdata: respArr, dbdataArr: respArr })
      retArr = retObject;
    });
    return retArr;
  }
