// Decides what the gate screens show. Kept free of the DOM so it can be
// tested with Node's built-in test runner.
(function (root) {
  var API = "http://172.16.1.52:7080/api/CarInfo";

  // Mirrors the old Entrance component: error first, then car too big,
  // then a full parking, otherwise the section to drive to.
  function describeEntrance(info) {
    if (info.error) {
      return {
        tone: "error",
        showPlate: false,
        lines: ["Car is too far", "Please come closer 🚙"],
      };
    }
    if (info.carSize === "ExtraLarge") {
      return {
        tone: "error",
        showPlate: true,
        lines: [
          info.carSize + " sized car detected 📸",
          "Sorry no available spaces for",
          "your size in our parking.",
        ],
      };
    }
    if (info.parkingArea === "No Free Parking Places") {
      return {
        tone: "error",
        showPlate: true,
        lines: [
          info.carSize + " sized car detected 📸",
          "Sorry no available spaces at the moment please check later ⌛️",
        ],
      };
    }
    return {
      tone: "success",
      showPlate: true,
      lines: [
        info.carSize + " sized car detected 📸",
        "Please proceed to " + info.parkingArea,
      ],
    };
  }

  function describeExit(ok, data) {
    if (!ok) {
      return { goodbye: false, message: "An error occurred while checking the car status." };
    }
    if (data.message === "Car has left the parking") {
      return { goodbye: true, message: null };
    }
    return { goodbye: false, message: data.message };
  }

  var api = { API: API, describeEntrance: describeEntrance, describeExit: describeExit };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.Parking = api;
  }
})(this);
