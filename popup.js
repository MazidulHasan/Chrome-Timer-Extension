const timeElemet = document.getElementById("time");
const nameElement = document.getElementById("name");
const currentTime = new Date().toLocaleTimeString();
timeElemet.textContent = `The time is : ${currentTime}`;

chrome.action.setBadgeText(
  {
    text: "Time",
  },
  () => {
    console.log("Finished setting badge text");
  }
);

chrome.storage.sync.get(["name"], (res)=>{
  const name = res.name ?? "???"
  nameElement.textContent = `Your name is : ${res.name}`
})