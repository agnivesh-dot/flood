const map = L.map("map").setView([10.8505, 76.2711], 7);


/* =========================
   BASE MAP
========================= */

const tileLayer = L.tileLayer(

  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

  {
    attribution: "OpenStreetMap"
  }

).addTo(map);



/* =========================
   LOAD FLOOD ZONES
========================= */

async function loadZones() {

  const response = await fetch(

   "https://flood-g55l.onrender.com/api/zones"

  );

  const data = await response.json();

  function zoneStyle(feature) {

    let color = "green";

    if (feature.properties.riskLevel === "high") {

      color = "red";

    }

    else if (feature.properties.riskLevel === "medium") {

      color = "orange";

    }

    return {

      color: color,
      fillColor: color,
      fillOpacity: 0.5,
      weight: 2

    };
  }


  const zoneLayer = L.geoJSON(

    data,

    {

      style: zoneStyle,

      onEachFeature: function (feature, layer) {

        layer.bindPopup(

          feature.properties.name +

          "<br>Risk: " +

          feature.properties.riskLevel

        );

      }

    }

  );

  zoneLayer.addTo(map);
}



/* =========================
   RAIN GAUGE MARKERS
========================= */

const rainLayer = L.layerGroup();

const cities = [

  { name: "Kochi", lat: 9.931, lng: 76.267 },

  { name: "Thrissur", lat: 10.527, lng: 76.214 },

  { name: "Kozhikode", lat: 11.258, lng: 75.780 }

];

cities.forEach(city => {

  L.circle(

    [city.lat, city.lng],

    {

      radius: 3000,
      color: "blue",
      fillOpacity: 0.3

    }

  )

    .bindPopup(

      city.name + " Rain Gauge"

    )

    .addTo(rainLayer);

});

rainLayer.addTo(map);



/* =========================
   CHECK RISK FUNCTION
========================= */

async function checkRisk(lat, lng) {

  const response = await fetch(

    "https://flood-g55l.onrender.com/api/check-location",

    {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify({

        lat: lat,
        lng: lng

      })

    }

  );

  const data = await response.json();

  const result =

    document.getElementById("result");


  if (data.riskLevel === "high") {

    result.innerHTML =

      "⚠ HIGH FLOOD RISK";

  }

  else if (data.riskLevel === "medium") {

    result.innerHTML =

      "🟠 MEDIUM FLOOD RISK";

  }

  else if (data.riskLevel === "low") {

    result.innerHTML =

      "🟢 LOW FLOOD RISK";

  }

  else {

    result.innerHTML =

      "✅ SAFE AREA";

  }

}



/* =========================
   MY LOCATION
========================= */

async function checkLocation() {

  navigator.geolocation.getCurrentPosition(

    async (pos) => {

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;


      const blueIcon = L.icon({

        iconUrl:

          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",

        iconSize: [25, 41]

      });


      L.marker(

        [lat, lng],

        { icon: blueIcon }

      )

        .addTo(map)

        .bindPopup("Your Location")

        .openPopup();


      map.setView([lat, lng], 12);


      /* check safe/danger */

      checkRisk(lat, lng);

    }

  );

}



/* =========================
   SEARCH PLACE
========================= */

async function searchLocation() {

  const place =

    document.getElementById("searchBox").value;


  const url =

    `https://nominatim.openstreetmap.org/search?format=json&q=${place}`;


  const response =

    await fetch(url);


  const data =

    await response.json();


  if (data.length > 0) {

    const lat = data[0].lat;
    const lng = data[0].lon;


    map.setView([lat, lng], 12);


    L.marker([lat, lng])

      .addTo(map)

      .bindPopup(place)

      .openPopup();


    /* IMPORTANT: check safe/danger */

    checkRisk(lat, lng);

  }

}



/* =========================
   LAYER CONTROL
========================= */

const overlays = {

  "Rain Gauges": rainLayer

};

L.control.layers(

  { "Map": tileLayer },

  overlays

).addTo(map);



/* =========================
   START
========================= */

loadZones();