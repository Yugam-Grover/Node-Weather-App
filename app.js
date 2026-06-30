const forecast = require("./utils/forecast");
const geoCodeRequest = require("./utils/geocode");

const location =
  process.argv.length > 2 ? process.argv.slice(2).join(" ") : null;

if (!location) {
  console.log("Please enter a location.");
} else {
  geoCodeRequest(location, (error, { lat, lon, place }) => {
    if (error) {
      return console.log("Error:", error);
    }
    forecast(lat, lon, (error, forecastData) => {
      if (error) {
        return console.log("Error:", error);
      }
      console.log(place);
      console.log(forecastData);
    });
  });
}
