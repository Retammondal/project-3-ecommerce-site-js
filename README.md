Learned New Concept
<script src="js/main.js" defer></script>
What this defer do...even after writing in head it will run this at last of content



# ** WHat I want to Implement?
1. in Search Input wan tot give Input delay by maintaining race condition also..just like
I did in React --> not going to remember the steps but need to do
2. Review Star based on Number...

# ** Problem ?
1. product details --> cart --> cart update quantity --> back by browser cart count still same....

# Proposed Structure : 

shop-mate/
│
├── index.html
├── product-details.html
├── cart.html
├── wishlist.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   │
│   ├── config/
│   │   └── config.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   └── helpers.js
│   │
│   ├── storage/
│   │   └── storage.js
│   │
│   ├── features/
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── wishlist.js
│   │
│   └── pages/
│       ├── home.js
│       ├── product-details.js
│       ├── cart-page.js
│       └── wishlist-page.js
│
├── README.md
└── .gitignore


# Concepts :
1. We should always use a api wehre all api calls will be put into function 
    async function fetchCategories() {
    try {
        const response = await fetch(CATEGORY_API);
        if (!response.ok){
            throw new Error(`HTTP Error :, ${response.status}`)     ***
        }
        const categories = await response.json();
        return categories
    } catch (error) {
        console.error("Failed to Fetch Product :", error)           ***
        throw error                                                 ***
    }
    }

# 22 Dec 26:
Many things are pending tomorrow will review and separate all the repetitive things in separate folder & will make main.js primary