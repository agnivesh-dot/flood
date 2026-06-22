const mongoose = require("mongoose");

const zoneSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  riskLevel:{
    type:String,
    required:true
  },

  district:{
    type:String,
    required:true
  },

  geometry:{

    type:{
      type:String,
      required:true
    },

    coordinates:{
      type:[[[Number]]],
      required:true
    }

  }

});

module.exports = mongoose.model("Zone",zoneSchema);