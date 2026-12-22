
// WHy this Function ? --> product.category --> gives Home-Decoration --> conver to Home Decoration
function formatCategories(category) {
  return category.replaceAll("-", " ")
}

// From API Price came in dollar need to convert in INR
// ? Although I am not using Live Dollar conversion value...
function convertToINR(price) {
  return (price * 97).toFixed(0)
}

export {formatCategories,convertToINR}