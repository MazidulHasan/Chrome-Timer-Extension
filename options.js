console.log("Hello from options");
const inputName = document.getElementById("name-id");
const timeInput = document.getElementById("time-input");
const saveBtn = document.getElementById("save-btn");

saveBtn.addEventListener("click", () => {
  const name = inputName.value;
  const notificationTime = timeInput.value;
  chrome.storage.sync.set({
    name,
    notificationTime,
  });
});

chrome.storage.sync.get(["name", "test", "notificationTime"], (res) => {
  inputName.value = res.name ?? "???";
  timeInput.value = res.notificationTime ?? 1000;
});
