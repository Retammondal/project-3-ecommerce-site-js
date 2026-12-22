
// Function getItem from LocalStorage based on Key; if not present [] array
function getItem(key) {
  return JSON.parse(localStorage.getItem(key)) || []
}

// Function to setItem in localstorage
function setItem(key, data) {
  return localStorage.setItem(key, JSON.stringify(data))
}

export {getItem, setItem}