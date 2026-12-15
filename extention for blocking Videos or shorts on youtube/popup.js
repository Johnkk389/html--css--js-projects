const ids = ["videos", "shorts", "all"];

chrome.storage.sync.get({videos: false, shorts: false, all: false}, (state) => {
    ids.forEach((id) => {
        document.getElementById(id).checked = state[id];
    });
});

ids.forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => {
            chrome.storage.sync.set({[id]: e.target.checked});
        });         
    });