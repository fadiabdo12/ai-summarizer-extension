console.log("AI summarizer Content script is loaded.");

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SHOW_SUMMARY_BOX") {
    const textToShow = message.text || "No text recieved.";
    console.log("starting summary box func");
    showSummaryBox(textToShow);
  }
});

// Create or update the summary box on the page
function showSummaryBox(text) {
  console.log("showSummaryBox called with text:", text);
  const existingBox = document.getElementById("ai-summary-box");

  // If the box already exists, just update the text
  if (existingBox) {
    const contentElement = existingBox.querySelector(".ai-summary-content");
    if (contentElement) {
      contentElement.textContent = text;
    }
    existingBox.style.display = "block";
    return;
  }

  //Create the outer box
  console.log("creating summary box");
  const box = document.createElement("div");
  box.id = "ai-summary-box";
  box.style.position = "fixed";
  box.style.bottom = "20px";
  box.style.right = "20px";
  box.style.maxWidth = "320px";
  box.style.backgroundColor = "#1e1e1e";
  box.style.color = "#ffffff";
  box.style.padding = "12px 14px";
  box.style.borderRadius = "8px";
  box.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
  box.style.fontFamily =
    "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
  box.style.fontSize = "14px";
  box.style.zIndex = "999999";
  box.style.display = "flex";
  box.style.flexDirection = "column";
  box.style.gap = "8px";

  //Title Line
  const title = document.createElement("div");
  title.textContent = "AI Summary";
  title.style.fontWeight = "bold";

  //Content text
  const content = document.createElement("div");
  content.className = "ai-summary-content";
  content.textContent = text;

  //Close button
  const closeButton = document.createElement("button");
  closeButton.textContent = "Close";
  closeButton.style.alignSelf = "flex-end";
  closeButton.style.padding = "4px 8px";
  closeButton.style.border = "none";
  closeButton.style.borderRadius = "4px";
  closeButton.style.cursor = "pointer";

  //Close button event
  closeButton.addEventListener("click", () => {
    box.style.display = "none";
  });

  //Append elements to the box
  box.appendChild(title);
  box.appendChild(content);
  box.appendChild(closeButton);

  //Append the box to the body
  document.body.appendChild(box);
}
