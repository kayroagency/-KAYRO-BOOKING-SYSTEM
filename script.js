document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let service = document.getElementById("service").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  let booking = {
    name,
    service,
    date,
    time
  };

  // Save bookings locally (demo system)
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  document.getElementById("message").innerText =
    "Booking successful! KAYRO has recorded your request.";

  document.getElementById("bookingForm").reset();
});