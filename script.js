
const discordInvite = "https://discord.gg/UWeb5t94n";

const copyButton = document.getElementById("copyBtn");
const message = document.getElementById("message");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(discordInvite);
    message.textContent = "Discord invite copied successfully!";
  } catch (error) {
    message.textContent = "Copy unavailable. Please try again.";
  }
});

