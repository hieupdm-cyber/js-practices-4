# 1. Copy the description and ask AI to walk me thought without coding
## Response
1. Analyse the requirements
Break the BurgerTech project into independent problems instead of trying to build the entire system at once.
Problem	Root cause to investigate	Knowledge required
Page reloads upon confirmation	Default form submission behaviour	preventDefault()
Selected food is not displayed	DOM is not updated correctly	DOM manipulation
Shopping cart management	Data and UI are not synchronised	Arrays, objects, rendering
Keyboard checkout	Missing keyboard event listener	Keyboard events
Dynamically generated buttons	Event listeners may not be attached correctly	Event Bubbling, Event Delegation
2. Design the interface
Before writing JavaScript, create your HTML structure. A basic kiosk could look like this:
BurgerTech
Self-service kiosk
Food menu
🍔
Classic Burger
50,000 đ
🍟
French Fries
25,000 đ
🥤
Soft Drink
15,000 đ
🍗
Fried Chicken
45,000 đ
Your order
Classic Burger × 2
French Fries × 1
Total amount125,000 đ
3 items selected
Customer information
Customer nameEnter your name
Phone numberEnter phone number
Confirm order
Ctrl
+
Enter
Quick checkout
Illustrative interface — not a functional implementation
Suggested HTML components:
Component	HTML element	Suggested ID
Food menu	section	food-menu
Shopping cart	section	cart
Selected food list	ul	cart-list
Total price	span	total-price
Customer information	form	order-form
Customer name	input	customer-name
Phone number	input	phone-number
Confirm order	button	checkout-btn
3. Design your data structure
Similar to your previous employee management and flight radar exercises, separate the data from the interface.

You should have two main arrays:
Food menu array
Available productsID: 1

Name: Burger

Price: 50000
ID: 2

Name: Fries

Price: 25000
Shopping cart array
Products selected by customersID: 1

Name: Burger

Price: 50000

Quantity: 2
Think of the shopping cart array as your single source of truth. The DOM should reflect the array, rather than acting as your data storage.

Questions to think about:
- What happens when a customer selects the same burger twice?
- Should you create another object or increase its quantity?
- How do you identify a specific product?
- Should the price be stored as a number or a string?
4. Fix the form reload issue
Start with the simplest bug.

Understand the default behaviour of an HTML form: when submitted, the browser normally navigates to the form's submission destination, which may reload the page.

Your tasks are to select the form, listen for the submit event, prevent the default behaviour, retrieve customer information and validate the input.

Methods to investigate:
Method	Purpose
document.getElementById()	Select the form
addEventListener()	Listen for submission
e.preventDefault()	Prevent default submission
FormData()	Retrieve form data
Object.fromEntries()	Convert form data into an object
Testing: Enter customer information and click Confirm. The page must not reload, and the information must remain available.
5. Render the food menu
Instead of manually writing every food item in HTML, try generating your food menu from the array.

You have two approaches.
	innerHTML	document.createElement()
Mechanism	Parses an HTML string	Creates a DOM node
Implementation	Shorter	More explicit
Dynamic event listeners	Replacing content can remove existing listeners	Can attach directly to elements
Security	Unsafe with untrusted HTML	Safer when using textContent
Learning objective	HTML manipulation	DOM manipulation
For this exercise, I recommend document.createElement() because the main objective is understanding the DOM.

Investigate these methods:

forEach(), createElement(), textContent, appendChild(), classList.add() and dataset.
6. Implement the Add to Cart behaviour
Before implementing anything, understand the logic flow.

Relevant methods to investigate:
Method	Use case
.find()	Find an existing product
.findIndex()	Find the position of a product
.push()	Add a new product
.filter()	Remove a product from the cart
.reduce()	Calculate total price
You have already used most of these methods in your previous employee management exercise.
7. Understand Event Bubbling and Event Delegation
This is probably the most important new concept in this assignment.
Event Bubbling
When you click a child element, the click event can propagate upwards through its ancestors.
The click event propagates from the button towards its ancestors.
Event Delegation
Instead of attaching an event listener to every food button, attach one listener to their parent container and determine which button was clicked.
Individual listeners
Burger
Fries
Chicken
Drink
4 event listeners
Event Delegation
Parent container
Burger
Fries
Chicken
Drink
1 event listener
Research the following properties and methods:
Property / Method	Purpose
event.target	Element where the event originated
event.currentTarget	Element that owns the listener
closest()	Find the nearest matching element or ancestor
dataset	Access custom data attributes
stopPropagation()	Stop further event propagation
Challenge: If you have 100 food items, and another 50 are dynamically added later, how many event listeners would you need with Event Delegation?
8. Render the shopping cart
Design a dedicated function responsible only for displaying the shopping cart.

The responsibility of this function should be to clear the previous cart display, iterate through the shopping cart array, create DOM elements and display the product name, quantity, subtotal and removal button.

Keep these two responsibilities separate:
User interaction
Add / Remove product
Update shopping cart array
Data management
Render cart
DOM management
Calculate total
Business logic
Avoid manually updating the DOM and the array independently in several places. That can cause inconsistencies.
9. Calculate the total price
Use your existing knowledge of .reduce().

The mathematical formula is:
\[
Total=\sum_{i=1}^{n}(Price_i\times Quantity_i)
\]
Here is an interactive example of what your calculation should achieve.
🍔 Burger
50.000 đ
1
50.000 đ
🍟 Fries
25.000 đ
1
25.000 đ
🥤 Drink
15.000 đ
0
0 đ
Total price75.000 đ
Reset
Total quantity: 2 items
Consider what the initial accumulator value should be when the shopping cart is empty.
10. Implement keyboard shortcuts
Investigate the keydown event.
Keyboard property	Purpose
event.key	Value of the pressed key
event.code	Physical keyboard key
event.ctrlKey	Whether Ctrl is held
event.metaKey	Whether Command is held on Mac
event.shiftKey	Whether Shift is held
event.repeat	Whether the key is being held down
Some common key values:
Key	event.key	Legacy keyCode
Enter	Enter	13
Escape	Escape	27
Space	" "	32
F2	F2	113
Backspace	Backspace	8
Delete	Delete	46
keyCode is deprecated, so prefer event.key or event.code.

I suggest the following shortcuts for this project:
- Ctrl / Cmd + Enter: Confirm order.
- Escape: Close confirmation dialog, if implemented.
Both clicking the Confirm button and using the keyboard shortcut should trigger the same form submission and validation workflow. Investigate the requestSubmit() method.
11. Plan your functions
These are suggested function names and responsibilities, not implementations.
Function	Responsibility
init()	Initialise the application
renderMenu()	Display available products
addToCart()	Add a product or increase quantity
removeFromCart()	Remove a selected product
renderCart()	Synchronise the cart UI with data
calculateTotal()	Calculate the total price
checkout()	Validate and process an order
handleKeyboard()	Handle keyboard shortcuts
This follows the Single Responsibility Principle: each function should have one clearly defined responsibility.
12. Test your application
Testing checklist
0/12 completed
[ ] Submitting the form does not reload the page
[ ] Food menu renders correctly
[ ] Selecting a product adds it to the cart
[ ] Selecting the same product increases quantity
[ ] Removing a product updates the array and DOM
[ ] Total price is calculated correctly
[ ] Empty cart displays a total of zero
[ ] Checkout with an empty cart is prevented
[ ] Invalid customer information is rejected
[ ] Keyboard shortcut triggers checkout
[ ] Holding down the shortcut does not create duplicate orders
[ ] Dynamically created buttons work through Event Delegation
Reset checklist
13. Recommended implementation order
Phase	Task	Difficulty
1	Create HTML structure	Easy
2	Create CSS layout	Easy
3	Prepare food data	Easy
4	Prevent form reload	Easy
5	Render food menu dynamically	Medium
6	Implement Add to Cart	Medium
7	Render shopping cart	Medium
8	Calculate total price	Easy
9	Implement Event Delegation and removal	Medium–Hard
10	Implement keyboard shortcuts	Medium
11	Validate checkout	Medium
12	Test edge cases	Medium
My suggestion: Don't start by writing the shopping cart logic. Build the HTML structure and prepare your product data first. Then implement one feature at a time, testing each function before moving to the next.

Given your previous JavaScript exercises, most of this project should be familiar. The two concepts you should spend the most time understanding are Event Delegation and synchronisation between application state and the DOM. These will also become important foundations when you start learning React.

# 2. Required AI to review my code
## Response
Your core shopping cart logic is now complete. You have also implemented the purchase button state and keyboard shortcut, which puts you ahead of the original development sequence.
1. Review your progress
BurgerTech — Development progress

75%


Fetch JSON data

Render food menu

Add to cart

Remove from cart

Handle zero quantity

Render shopping cart

Calculate total price

Disable purchase button when cart is empty

Keyboard shortcut

Event Delegation

Form submission and preventDefault()

Checkout validation


This assessment is based on your JavaScript; I haven't tested it against your latest HTML.
2. Improve your calculatePrice()
Your current implementation is correct:
const sumPrice = [];
cart.forEach(item => {
    const price = item.quantity * item.price;
    sumPrice.push(price);
});

totalPrice = sumPrice.reduce((total, current) => total + current, 0);


However, you are iterating through the data twice and creating an unnecessary intermediate array.
Current approach
cart array


forEach()


sumPrice array


reduce()


totalPrice


Time complexity: O(n)Auxiliary space: O(n)

Optimised approach
cart array


reduce()
Multiply and accumulate

totalPrice


Time complexity: O(n)Auxiliary space: O(1)


Your challenge: Apply .reduce() directly to cart. Remember that current will now represent a food object instead of a number.
3. Review your purchase logic
This is a good implementation:
function updatePurchaseBtn() {
    purchaseBtn.disabled = totalPrice === 0;
}

function purchase() {
    if (totalPrice === 0) return;
    console.log("Purchased");
}


You have implemented two layers of protection.
Layer	Responsibility
UI protection	Disable the purchase button
Logic protection	Prevent the purchase function from processing an empty cart

This is a good defensive programming practice. You should not rely entirely on the UI to enforce business rules.

However, checking cart.length would be more appropriate if the business rule is specifically that customers cannot purchase an empty cart.
4. Review your keyboard shortcut
Your current implementation:
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !purchaseBtn.disabled) {
        purchase();
    }
});


This works, but there are potential edge cases.
Scenario	Potential problem
User holds Enter	Purchase executes repeatedly
User types inside an input	Accidental purchase
User presses Enter while focusing the purchase button	Both keyboard and native button events may execute
User presses Enter inside a form	Default form submission may occur

Investigate these properties:
- e.repeat
- e.ctrlKey
- e.metaKey
- e.target
- e.preventDefault()
I recommend using Ctrl + Enter or Command + Enter as the dedicated purchase shortcut to reduce accidental purchases.
5. Next step — Event Delegation
Currently, you create an event listener for every Add button:
addBtn.addEventListener("click", () => addToCart(item));


And every Remove button:
removeBtn.addEventListener("click", () => removeFromCart(item));


Your next challenge is to replace these individual listeners with Event Delegation.
Current implementation
Classic Burger



Cheeseburger



French Fries



Fried Chicken



15 menu items = 15 listeners

Event Delegation
food-list


Classic Burger

Cheeseburger

French Fries

Fried Chicken


15 menu items = 1 listener


Implementation roadmap
Step	Task	Hint
1	Associate each button with a food ID	dataset
2	Remove individual button listeners	addEventListener()
3	Attach a listener to the parent food-list	Event Bubbling
4	Identify which button was clicked	e.target, .closest()
5	Retrieve the selected food ID	dataset
6	Find the corresponding food object	.find()
7	Call your existing addToCart()	Reuse existing logic
8	Repeat for cart-list	removeFromCart()

Remember that values retrieved from dataset are strings, whereas your food IDs are numbers.
6. Remaining development tasks
Once Event Delegation is complete, you only need to implement the customer information form, intercept its submission using e.preventDefault(), validate customer information and connect both checkout methods to the same submission workflow.
Minor code improvements
You should also consider the following:
Current issue	Improvement
renderFoodList() doesn't clear previous content	Clear the container before rendering to prevent duplication
item-quanity	Correct typo to item-quantity
innerHTML for displaying total	Use textContent since no HTML parsing is required
VND50000	Format using .toLocaleString()
Repeated renderCartList() and calculatePrice() calls	Consider a shared UI update function

Focus on Event Delegation next. Your cart's business logic doesn't need to change. You are only changing how user interactions are captured and passed to your existing functions.