function renderItems(items) {
    const list = document.getElementById("list");
    list.innerHTML = "";
    items.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "item";
  
      const textarea = document.createElement("textarea");
      textarea.value = item.text;
  
      const buttons = document.createElement("div");
      buttons.className = "buttons";
  
      const copyBtn = document.createElement("button");
      copyBtn.textContent = "Copy";
      copyBtn.onclick = () => navigator.clipboard.writeText(textarea.value);
  
      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.onclick = () => {
        items[index].text = textarea.value;
        chrome.storage.local.set({ copiedItems: items });
      };
  
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => {
        items.splice(index, 1);
        chrome.storage.local.set({ copiedItems: items });
        renderItems(items);
      };
  
      buttons.append(copyBtn, saveBtn, deleteBtn);
      wrapper.append(textarea, buttons);
      list.appendChild(wrapper);
    });
  }
  
  chrome.storage.local.get({ copiedItems: [] }, (data) => {
    renderItems(data.copiedItems);
  });
  