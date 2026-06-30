const request = require("request");
// const API_KEY = process.env.GEOCODE_API_KEY;
const geoCodeRequest = (address, callback) => {
  const geoCodeUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=a8730ccf3de645fcb9e47d83efc812dc`;

  request({ url: geoCodeUrl, json: true }, (err, { body }) => {
    const { lat, lon, formatted } = body.features[0].properties;
    if (err) {
      callback("Unable to interact with the location API", undefined);
    } else if (body.features.length === 0) {
      callback("Unable to find Location. Try another Search!", undefined);
    } else {
      callback(undefined, {
        lat,
        lon,
        place: formatted,
      });
    }
  });
};

module.exports = geoCodeRequest;
