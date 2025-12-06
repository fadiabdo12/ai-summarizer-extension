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

//Simple fake Ai summarization function
async function getSummary(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return "No text selected for summarization.";
  }

  //Fake summary logic
  const maxChars = 200;
  let summaryBase = trimmed;

  //Try to cut at a sentence boundary if possible
  const sentenceEnd = trimmed.indexOf(". ");
  if (sentenceEnd !== -1 && sentenceEnd < maxChars) {
    summaryBase = trimmed.slice(0, sentenceEnd + 1);
  } else if (trimmed.length > maxChars) {
    summaryBase = trimmed.slice(0, maxChars) + "...";
  }

  return `Fake Summary: ${summaryBase}`;
}

// Listen for clicks on our context menu item
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "summarize-selection") {
    const selectedText = info.selectionText || "";
    console.log("Selected text to summarize:", selectedText);
    console.log("clicked from tab:", tab.id, tab.title);

    //Show a loading message that it's summarizing
    chrome.tabs.sendMessage(
      tab.id,
      { type: "SHOW_SUMMARY_BOX", text: "Summarizing..." }
      // () => {
      //   if (chrome.runtime.lastError) {
      //     console.warn(
      //       "Error sending initial message to content script:",
      //       chrome.runtime.lastError
      //     );
      //   }
      // }
    );

    try {
      //Getting the fake summary
      const summaryText = await getSummary(selectedText);

      //Send the summary to the content script to display
      chrome.tabs.sendMessage(
        tab.id,
        {
          type: "SHOW_SUMMARY_BOX",
          text: summaryText,
        }
        // () => {
        //   if (chrome.runtime.lastError) {
        //     console.warn(
        //       "Error sending summary message to content script:",
        //       chrome.runtime.lastError
        //     );
        //   }
        // }
      );
    } catch (error) {
      console.error("Error during summarization:", error);

      //If there's an error, Show an error message in the box
      chrome.tabs.sendMessage(
        tab.id,
        {
          type: "SHOW_SUMMARY_BOX",
          text: "Sorry, something went wrong while generating a summary.",
        },
        () => {
          if (chrome.runtime.lastError) {
            console.warn(
              "Error sending error message to content script:",
              chrome.runtime.lastError
            );
          }
        }
      );
    }
  }
});
