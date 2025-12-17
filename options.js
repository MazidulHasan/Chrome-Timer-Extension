console.log("Hello from options");
const inputName = document.getElementById("name-id")
const saveBtn = document.getElementById('save-btn')

saveBtn.addEventListener("click", ()=>{
    console.log(inputName.value);
    const name = inputName.value
    chrome.storage.sync.set({
        name,
    }, ()=>{
        console.log(`Name is set to local storage as:: ${name}`);
    })
})

chrome.storage.sync.get(["name", "test"],(res)=>{
    inputName.value = res.name ?? "???"
})