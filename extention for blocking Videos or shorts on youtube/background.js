chrome.commands.onCommand.addListener(async (command) => {
    if (command === "toggle-all") {
        const {all} = await chrome.storage.sync.get({all: false});
        await chrome.storage.sync.set({all: !all});
    }
});