document.addEventListener("copy", () => {
    const selectedText = window.getSelection().toString();
    if (selectedText.trim()) {
      chrome.storage.local.get({ copiedItems: [] }, ({ copiedItems }) => {
        copiedItems.unshift({ text: selectedText, timestamp: Date.now() });
        chrome.storage.local.set({ copiedItems });
      });
    }
  });
  