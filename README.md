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
ecommerce-store/
│
├── index.html
├── product-details.html
├── cart.html
├── wishlist.html
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   │
│   ├── services/
│   │   └── productService.js
│   │
│   ├── utils/
│   │   ├── storage.js
│   │   └── helpers.js
│   │
│   ├── components/
│   │   ├── productCard.js
│   │   └── notifications.js
│   │
│   └── pages/
│       ├── home.js
│       ├── productDetails.js
│       ├── cart.js
│       └── wishlist.js
│
├── README.md
└── .gitignore