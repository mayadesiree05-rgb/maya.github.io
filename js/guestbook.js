(function () {
  // The publishable key is meant to be public; Row Level Security in Supabase
  // only allows visitors to read and add entries.
  var SUPABASE_URL = "https://lkijbcxbatshzwanilqg.supabase.co";
  var SUPABASE_KEY = "sb_publishable_RyJ25pcvpVVPm1deKwTTIA_32F6vYuN";
  var ENDPOINT = SUPABASE_URL + "/rest/v1/guestbook";
  var HEADERS = { "apikey": SUPABASE_KEY };

  document.addEventListener("DOMContentLoaded", function () {
    var section = document.getElementById("guestbook");
    var form = document.getElementById("guestbook-form");
    var list = document.getElementById("guestbook-entries");
    var status = document.getElementById("guestbook-status");
    if (!section || !form || !list || !status) return;
    section.hidden = false;

    function render(entries) {
      list.textContent = "";
      if (!entries.length) {
        status.textContent = "No entries yet. Be the first to sign!";
        return;
      }
      status.textContent = "";
      entries.forEach(function (entry) {
        var li = document.createElement("li");
        li.className = "entry";

        var head = document.createElement("p");
        head.className = "entry-head";
        var name = document.createElement("strong");
        name.textContent = entry.name;
        var date = document.createElement("time");
        date.dateTime = entry.created_at;
        date.textContent = new Date(entry.created_at).toLocaleDateString();
        head.appendChild(name);
        head.appendChild(document.createTextNode(" · "));
        head.appendChild(date);

        var msg = document.createElement("p");
        msg.className = "entry-message";
        msg.textContent = entry.message;

        li.appendChild(head);
        li.appendChild(msg);
        list.appendChild(li);
      });
    }

    function load() {
      status.textContent = "Loading entries…";
      return fetch(ENDPOINT + "?select=name,message,created_at&order=created_at.desc&limit=100", {
        headers: HEADERS
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).then(render).catch(function () {
        status.textContent = "Could not load the guestbook right now.";
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = form.elements["name"];
      var msgInput = form.elements["message"];
      var button = form.querySelector("button[type=submit]");
      var name = nameInput.value.trim();
      var message = msgInput.value.trim();
      if (!name || !message) return;

      button.disabled = true;
      fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "apikey": SUPABASE_KEY,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({ name: name, message: message })
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        return load();
      }).catch(function () {
        status.textContent = "Could not save your entry. Please try again.";
      }).then(function () {
        button.disabled = false;
      });
    });

    load();
  });
})();
