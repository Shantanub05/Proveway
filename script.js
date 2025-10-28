// ================================
// BOGO Offer - Interactive JavaScript
// ================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeOfferSelection();
    setupEventListeners();
});

// ================================
// Pricing Configuration
// ================================
const PRICING = {
    1: { price: 10.00, original: 24.00, discount: '10% Off' },
    2: { price: 18.00, original: 24.00, discount: '20% Off' },
    3: { price: 24.00, original: 24.00, discount: '30% Off' }
};

// ================================
// Initialize Offer Selection
// ================================
function initializeOfferSelection() {
    // Get the initially checked radio button
    const checkedRadio = document.querySelector('.offer-radio:checked');

    if (checkedRadio) {
        const selectedBox = checkedRadio.closest('.offer-box');
        selectedBox.classList.add('selected');

        // Update total price based on initial selection
        updateTotalPrice(checkedRadio.value);
    }
}

// ================================
// Setup Event Listeners
// ================================
function setupEventListeners() {
    // Get all radio buttons
    const radioButtons = document.querySelectorAll('.offer-radio');

    // Add change event listener to each radio button
    radioButtons.forEach(radio => {
        radio.addEventListener('change', handleOfferSelection);
    });

    // Add click event listener to offer boxes for better UX
    const offerBoxes = document.querySelectorAll('.offer-box');
    offerBoxes.forEach(box => {
        box.addEventListener('click', function(e) {
            // Prevent double triggering if radio button itself was clicked
            if (e.target.classList.contains('offer-radio')) {
                return;
            }

            // Find and click the radio button inside this box
            const radio = this.querySelector('.offer-radio');
            if (radio && !radio.checked) {
                radio.checked = true;
                handleOfferSelection.call(radio);
            }
        });
    });

    // Add to Cart button functionality
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', handleAddToCart);

    // Dropdown change listeners (for future functionality)
    const selects = document.querySelectorAll('.custom-select');
    selects.forEach(select => {
        select.addEventListener('change', handleDropdownChange);
    });
}

// ================================
// Handle Offer Selection
// ================================
function handleOfferSelection() {
    const selectedValue = this.value;
    const allBoxes = document.querySelectorAll('.offer-box');

    // Remove 'selected' class from all boxes
    allBoxes.forEach(box => {
        box.classList.remove('selected');
    });

    // Add 'selected' class to the selected box
    const selectedBox = this.closest('.offer-box');
    selectedBox.classList.add('selected');

    // Update total price
    updateTotalPrice(selectedValue);

    // Smooth scroll to expandable options if option 2 is selected
    if (selectedValue === '2') {
        setTimeout(() => {
            const expandableSection = selectedBox.querySelector('.expandable-options');
            if (expandableSection) {
                expandableSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }
        }, 300);
    }
}

// ================================
// Update Total Price
// ================================
function updateTotalPrice(selectedOption) {
    const totalAmountElement = document.querySelector('.total-amount');
    const pricing = PRICING[selectedOption];

    if (pricing && totalAmountElement) {
        // Animate price change
        totalAmountElement.style.opacity = '0.5';

        setTimeout(() => {
            totalAmountElement.textContent = `$${pricing.price.toFixed(2)} USD`;
            totalAmountElement.style.opacity = '1';
        }, 150);
    }
}

// ================================
// Handle Dropdown Changes
// ================================
function handleDropdownChange(e) {
    const dropdown = e.target;
    const selectedValue = dropdown.value;

    // Visual feedback for dropdown selection
    dropdown.style.borderColor = '#ff6b9d';

    setTimeout(() => {
        dropdown.style.borderColor = '#d1d1d1';
    }, 300);

    // Log selection for debugging (can be removed in production)
    console.log(`Selected ${dropdown.classList.contains('size-select') ? 'Size' : 'Color'}: ${selectedValue}`);
}

// ================================
// Handle Add to Cart
// ================================
function handleAddToCart() {
    // Get selected offer
    const selectedRadio = document.querySelector('.offer-radio:checked');

    if (!selectedRadio) {
        alert('Please select an offer option');
        return;
    }

    const selectedOption = selectedRadio.value;
    const pricing = PRICING[selectedOption];

    // Prepare cart data
    const cartData = {
        option: `${selectedOption} Unit`,
        price: pricing.price,
        discount: pricing.discount
    };

    // If option 2 is selected, get size and color selections
    if (selectedOption === '2') {
        const selectedBox = selectedRadio.closest('.offer-box');
        const sizeSelects = selectedBox.querySelectorAll('.size-select');
        const colorSelects = selectedBox.querySelectorAll('.color-select');

        cartData.items = [
            {
                size: sizeSelects[0]?.value || 'S',
                color: colorSelects[0]?.value || 'Black'
            },
            {
                size: sizeSelects[1]?.value || 'S',
                color: colorSelects[1]?.value || 'Colour'
            }
        ];
    }

    // Log cart data (in production, this would send to backend)
    console.log('Cart Data:', cartData);

    // Visual feedback
    const btn = this;
    const originalText = btn.innerHTML;

    btn.innerHTML = '✓ Added to Cart';
    btn.style.backgroundColor = '#4caf50';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = '#ff6b9d';
    }, 2000);

    // Show success message
    showSuccessMessage('Product added to cart successfully!');
}

// ================================
// Show Success Message
// ================================
function showSuccessMessage(message) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-size: 14px;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Append to body
    document.body.appendChild(messageDiv);

    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            messageDiv.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// ================================
// Utility Functions
// ================================

// Format price to USD currency
function formatPrice(price) {
    return `$${price.toFixed(2)} USD`;
}

// Validate form selections
function validateSelections() {
    const selectedRadio = document.querySelector('.offer-radio:checked');

    if (!selectedRadio) {
        return { valid: false, message: 'Please select an offer' };
    }

    if (selectedRadio.value === '2') {
        const selectedBox = selectedRadio.closest('.offer-box');
        const selects = selectedBox.querySelectorAll('.custom-select');

        for (let select of selects) {
            if (!select.value) {
                return { valid: false, message: 'Please select all size and color options' };
            }
        }
    }

    return { valid: true };
}

// ================================
// Export for testing (optional)
// ================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PRICING,
        formatPrice,
        validateSelections
    };
}
