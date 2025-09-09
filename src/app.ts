import axios from "axios";

// Grab the form element and input field from the DOM
const form = document.querySelector("form")!;
const addressInput = document.getElementById("address")! as HTMLInputElement;

// Your Google Maps API Key
const GOOGLE_API_KEY = "YOUR_API_KEY";

// Let TypeScript know that the global "google" variable exists
declare var google: any;

// Define the shape of the Google Geocoding API response
type GoogleGeocodingResponse = {
  results: { geometry: { location: { lat: number; lng: number } } }[]; // Note: should be lowercase 'number'
  status: "OK" | "ZERO_RESULTS"; // typo fixed: "ZER_RESULTS" -> "ZERO_RESULTS"
};

// Main function: runs when form is submitted
function searchAddressHandler(event: Event) {
  event.preventDefault(); // Prevents page refresh on form submit
  const enteredAddress = addressInput.value;

  // Send entered address to Google’s Geocoding API
  axios
    .get<GoogleGeocodingResponse>(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURI(
        enteredAddress
      )}&key=${GOOGLE_API_KEY}`
    )
    .then((response) => {
      // If the API didn’t return a valid result
      if (response.data.status !== "OK") {
        throw new Error("Could not fetch location!");
      }

      // Extract coordinates from the API response
      const coordinates = response.data.results[0].geometry.location;

      // Render a Google Map centered on those coordinates
      const map = new google.maps.Map(document.getElementById("map"), {
        center: coordinates,
        zoom: 16,
      });

      // Add a marker to the map at the found location
      new google.maps.Marker({ position: coordinates, map: map });
    })
    .catch((err) => {
      alert(err.message);
      console.log(err);
    });
}

// Attach the handler to the form’s submit event
form.addEventListener("submit", searchAddressHandler);
