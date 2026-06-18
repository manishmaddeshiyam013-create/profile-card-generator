const form = document.getElementById("profileForm");
const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    bio: document.getElementById("bio").value,
    imageUrl: document.getElementById("imageUrl").value,
  };

  const response = await fetch("/generate-profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  profileCard.innerHTML = `
    <div class="card">
      <img src="${result.imageUrl}" alt="Profile">
      <h2>${result.name}</h2>
      <p>${result.bio}</p>
    </div>
  `;
});