(function () {
  var welcome = document.getElementById("welcome");
  var entrance = document.getElementById("entrance");
  var plate = document.getElementById("plate");
  var plateText = document.getElementById("plate-text");
  var entranceText = document.getElementById("entrance-text");
  var countdown = document.getElementById("countdown");

  function showEntrance(info) {
    var view = Parking.describeEntrance(info);

    entrance.className = "screen " + view.tone;
    entranceText.className = view.tone === "error" ? "error-message" : "info-text";
    plate.hidden = !view.showPlate;
    plateText.textContent = info.plateNumber;

    // textContent keeps API values from being read as HTML.
    entranceText.textContent = "";
    view.lines.forEach(function (line, index) {
      if (index > 0) entranceText.appendChild(document.createElement("br"));
      entranceText.appendChild(document.createTextNode(line));
    });

    welcome.hidden = true;
    entrance.hidden = false;

    // Back to the welcome screen after 15 seconds, warning for the last 5.
    var secondsLeft = 15;
    countdown.hidden = true;
    var tick = setInterval(function () {
      if (secondsLeft > 1) secondsLeft -= 1;
      if (secondsLeft <= 5) {
        countdown.textContent = "⚠️ Time remaining: " + secondsLeft + " seconds ⚠️";
        countdown.hidden = false;
      }
    }, 1000);
    setTimeout(function () {
      clearInterval(tick);
      entrance.hidden = true;
      welcome.hidden = false;
    }, 15000);
  }

  document.getElementById("open-gate").addEventListener("click", async function () {
    var response = await fetch(
      Parking.API + "/get-entering-car?carSize=m&sectionToGo=B&carPlate=283822",
      { method: "GET", headers: { "Content-Type": "application/json" } }
    );

    if (response.status === 400) {
      showEntrance({
        carSize: "",
        parkingArea: "",
        plateNumber: "",
        error: "Car is too far. Please come closer 🚗",
      });
    } else {
      showEntrance(await response.json());
    }
  });
})();
