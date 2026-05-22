import "./styles.css";

// Menu data structure
var menuLinks = [
  { text: "about", href: "/about" },
  { text: "catalog", href: "/catalog" },
  { text: "orders", href: "/orders" },
  { text: "account", href: "/account" }
];

// Select and cache the <main> element
const mainEl = document.querySelector("main");

// Set background color
mainEl.style.backgroundColor = "var(--main-bg)";

// Set content
mainEl.innerHTML = "<h1>DOM Manipulation</h1>";

// Add flex-ctr class
mainEl.classList.add("flex-ctr");

// Select and cache the top menu element
const topMenuEl = document.getElementById("top-menu");

// Set height to 100%
topMenuEl.style.height = "100%";

// Set background color
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";

// Add flex-around class
topMenuEl.classList.add("flex-around");

// Loop through menuLinks array
menuLinks.forEach(function(link) {

  // Create <a> element
  const newLink = document.createElement("a");

  // Set href attribute
  newLink.setAttribute("href", link.href);

  // Set text content
  newLink.textContent = link.text;

  // Append to top menu
  topMenuEl.appendChild(newLink);
});