console.log("Background script is loaded.");

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed and ready.");

  // Create the context menu item when the extension is installed/updated
  chrome.contextMenus.create({
    id: "summarize-selection",
    title: "summarize selected text",
    contexts: ["selection"],
  });
});

// Listen for clicks on our context menu item
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "summarize-selection") {
    const selectedText = info.selectionText || "";
    console.log("Selected text to summarize:", selectedText);
    console.log("clicked from tab:", tab.id, tab.title);

    // Send a message to the content script to show the summary box
    chrome.tabs
      .sendMessage(tab.id, {
        type: "SHOW_SUMMARY_BOX",
        text: selectedText,
      })
      .catch((error) => {
        console.warn("Error sending message to content script:", error);
      });
  }
});
