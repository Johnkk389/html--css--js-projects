function findMainVideo() {
    const videos = [...document.querySelectorAll("video")];

    return videos
        .filter((v) => v.readyState > 0 && !v.disablePictureInPicture)
        .sort((a, b) => (b.offsetWidth * b.offsetHeight) - (a.offsetWidth * a.offsetHeight))[0];
}

function addMiniPlayerButton() {
    if (document.getElementById("mini-player-btn")) return;

    const btn = document.getElementById("button");
    btn.id = "mini-player-btn";
    btn.textContent = "⧉ Mini Player";
    Object.assign(btn.style, {
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: "2147483647",
        padding: "8px 14px",
        background: "#222",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
    });

    btn.addEventListener("click", async () => {
        const video = findMainVideo();
        if (!video) {
            alert("No video found for Picture-in-Picture.");
            return;
        }
        try {
            if (document.pictureInPictureElement) {
                await document.exitPictureInPicture();
            } else {
                await video.requestPictureInPicture();
            }
        } catch (err) {
            console.error("Error entering/exiting Picture-in-Picture:", err);
        }
    });

    document.body.appendChild(btn);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMiniPlayerButton);
} else {
    addMiniPlayerButton();
}

btn.addEventListener("click", async () => {
    const pipWin = await documentPictureInPicture.requestWindow({width: 400, height: 225})
    const video = findMainVideo();
    pipWin.document.body.append(video);
    pipWin.focus();
});