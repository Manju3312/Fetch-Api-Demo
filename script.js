const loadBtn = document.getElementById("loadBtn");
const friendContainer = document.getElementById("friendContainer");

// Array of friends (you can add your own details here)
const friends = [
  {
    name: "Sathish Reddy",
    email: "sathish@example.com",
    city: "ongole",
    phone: "9876543210"
  },
  {
    name: "Venkat Rao",
    email: "rajesh@example.com",
    city: "Darsi",
    phone: "9876501234"
  },
  {
    name: "Ramesh Nunavath",
    email: "ramesh@example.com",
    city: "Hyderbad",
    phone: "9123456789"
  },
  {
    name: "Ambati Venkatesh",
    email: "ambati@example.com",
    city: "Nellore",
    phone: "9988776655"
  },

  {
    name: "Manju",
    email: "manju@example.com",
    city: "Ongole",
    phone: "9988776655"
  },
  {
    name: "Hital",
    email: "hital@example.com",
    city: "Kanigiri",
    phone: "9988116655"
  },

  {
    name: "Pavan",
    email: "Pavn@example.com",
    city: "Hyderbad",
    phone: "4588776655"
  },
  {
    name: "Harsha",
    email: "hasrha@example.com",
    city: "Hyderbad",
    phone: "41238776655"
  }
];

// Function to display friends
function showFriends() {
  friendContainer.innerHTML = "";

  friends.forEach(friend => {
    const card = document.createElement("div");
    card.classList.add("friend-card");

    card.innerHTML = `
      <div class="avatar">${friend.name.charAt(0)}</div>
      <h3>${friend.name}</h3>
      <p><strong>📧 Email:</strong> ${friend.email}</p>
      <p><strong>🏙️ City:</strong> ${friend.city}</p>
      <p><strong>📞 Phone:</strong> ${friend.phone}</p>
    `;

    friendContainer.appendChild(card);
  });
}

loadBtn.addEventListener("click", showFriends);
