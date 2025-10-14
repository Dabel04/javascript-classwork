// Shopping Cart Application (Browser Version)
let cart = []; // Array to hold cart items

function showMenu() {
  let choice = prompt(
    "=== MAIN MENU ===\n1. Add to cart\n2. Remove from cart\n3. View cart\n4. Exit\n\nEnter your choice (1-4):"
  );

  switch (choice) {
    case "1":
      addToCart();
      break;
    case "2":
      removeFromCart();
      break;
    case "3":
      viewCart();
      break;
    case "4":
      alert("Goodbye!");
      return; // stop the app
    default:
      alert("Invalid choice. Please try again.");
      showMenu(); // show again
  }
}

function addToCart() {
  let item = prompt("Enter item to add:");
  if (item) {
    cart.push(item);
    alert(`${item} added to cart.`);
  } else {
    alert("No item entered.");
  }
  showMenu();
}

function removeFromCart() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    showMenu();
    return;
  }

  let item = prompt("Enter item name to remove:");
  const index = cart.indexOf(item);

  if (index !== -1) {
    cart.splice(index, 1);
    alert(`${item} removed from cart.`);
  } else {
    alert(`${item} not found in cart.`);
  }

  showMenu();
}

function viewCart() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
  } else {
    let list = cart.map((item, i) => `${i + 1}. ${item}`).join("\n");
    alert("Items in your cart:\n" + list);
  }
  showMenu();
}

// Start the application
showMenu();