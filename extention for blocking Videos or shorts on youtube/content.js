const DEFAULTS = {shorts: false, videos: false, all: false}

function applyState(state) {
    const root = document.documentElement;
    root.classList.toggle("yt-block-shorts", !!state.shorts);
    root.classList.toggle("yt-block-videos", !!state.videos);
    root.classList.toggle("yt-block-all", !!state.all);

    if (state.shorts && location.pathname.startsWith("/shorts")) {
        location.replace("/")
    }
}

function refresh() {
    chrome.storage.sync.get(DEFAULTS, applyState);
}

refresh();

chrome.storage.onChanged.addListener((changes, area)=> {
    if (area==="sync") refresh();
});

document.addEventListener("yt-navigate-finish", refresh)