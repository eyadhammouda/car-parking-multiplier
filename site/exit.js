(function () {
  var message = document.getElementById("message");

  document.getElementById("open-gate").addEventListener("click", async function () {
    var response = await fetch(Parking.API + "/get-existing-car", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    var result = Parking.describeExit(response.ok, response.ok ? await response.json() : null);
    if (result.goodbye) {
      document.getElementById("exit").hidden = true;
      document.getElementById("goodbye").hidden = false;
    } else {
      message.textContent = result.message;
      message.hidden = !result.message;
    }
  });
})();
