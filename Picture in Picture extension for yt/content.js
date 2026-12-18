function findMainVideo() {
  const videos = [...document.querySelectorAll("video")];
  return videos
    .filter(v => v.readyState > 0 && !v.disablePictureInPicture)
    .sort((a, b) => (b.offsetWidth * b.offsetHeight) - (a.offsetWidth * a.offsetHeight))[0];
}

function addMiniPlayerButton() {
  if (document.getElementById("mini-player-host")) return;

  // Shadow DOM keeps the page's CSS from restyling our button
  const host = document.createElement("div");
  host.id = "mini-player-host";
  host.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:2147483647;width:auto;height:auto;margin:0;padding:0;";
  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      :host { all: initial; }
      button {
        "position: fixed !important",
        "top: auto !important",
        "left: auto !important",
        "bottom: 20px !important",
        "right: 20px !important",
        "width: max-content !important",
        "height: auto !important",
        "max-width: none !important",
        "max-height: none !important",
        "display: block !important",
        "transform: none !important",
        "margin: 0 !important",
        "padding: 0 !important",
        "z-index: 2147483647 !important",
        "contain: layout style"
      }
      button:hover { background: #333; }
    </style>
    <button type="button">⧉ Mini Player</button>
  `;

  const btn = shadow.querySelector("button");
  btn.addEventListener("click", async () => {
    const video = findMainVideo();
    if (!video) {
      alert("No video found on this page.");
      return;
    }
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch (err) {
      console.error("Mini player failed:", err);
    }
  });

  document.documentElement.appendChild(host);
}

// Add the button now, and again after YouTube's in-page navigation
addMiniPlayerButton();
document.addEventListener("yt-navigate-finish", addMiniPlayerButton);

// Fallback for other single-page sites: re-add the button if it gets removed
new MutationObserver(() => {
  if (!document.getElementById("mini-player-host")) addMiniPlayerButton();
}).observe(document.documentElement, { childList: true });