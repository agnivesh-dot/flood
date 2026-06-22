const express = require("express");
const router = express.Router();

const Zone = require("../models/zone");


/* =========================
   GET ALL FLOOD ZONES
========================= */

router.get("/zones", async (req, res) => {

  try {

    const zones = await Zone.find();

    const geojson = {

      type: "FeatureCollection",

      features: zones.map(zone => ({

        type: "Feature",

        properties: {

          name: zone.name,
          riskLevel: zone.riskLevel,
          district: zone.district

        },

        geometry: zone.geometry

      }))

    };

    res.json(geojson);

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: error.message

    });

  }

});


/* =========================
   CHECK USER LOCATION
========================= */

router.post("/check-location", async (req, res) => {

  try {

    const { lat, lng } = req.body;

    console.log("Checking location:", lat, lng);


    /* CHECK IF POINT IS INSIDE POLYGON */

    const zone = await Zone.collection.findOne({

      geometry: {

        $geoIntersects: {

          $geometry: {

            type: "Point",

            coordinates: [

              parseFloat(lng),
              parseFloat(lat)

            ]

          }

        }

      }

    });


    console.log("Zone found:", zone);


    /* IF INSIDE FLOOD ZONE */

    if (zone) {

      return res.json({

        riskLevel: zone.riskLevel,
        district: zone.district,
        zoneName: zone.name

      });

    }


    /* SAFE AREA */

    else {

      return res.json({

        riskLevel: "none"

      });

    }

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: error.message

    });

  }

});


module.exports = router;