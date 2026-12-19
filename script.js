
// =========================================
// AUREVIA - INTERACTIVE PRICING WEBSITE
// =========================================


// 1. SELECT HTML ELEMENTS

const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const priceAmounts = document.querySelectorAll(".amount");
const billingNotes = document.querySelectorAll(".billing-note");

const filterButtons = document.querySelectorAll(".filter-btn");
const pricingCards = document.querySelectorAll(".pricing-card");

const chooseButtons = document.querySelectorAll(".choose-btn");

const planModal = document.getElementById("planModal");
const closeModal = document.getElementById("closeModal");
const doneButton = document.getElementById("doneButton");

const selectedPlan = document.getElementById("selectedPlan");
const selectedPrice = document.getElementById("selectedPrice");


// 2. MONTHLY / YEARLY PRICE TOGGLE

billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    priceAmounts.forEach(function (price) {

        const monthlyPrice = Number(price.dataset.monthly);
        const yearlyPrice = Number(price.dataset.yearly);

        if (isYearly) {
            price.textContent = yearlyPrice;
        } else {
            price.textContent = monthlyPrice;
        }

    });

    // Update billing labels

    if (isYearly) {

        monthlyLabel.classList.remove("active-label");
        yearlyLabel.classList.add("active-label");

        billingNotes.forEach(function (note) {
            note.textContent = "Billed annually";
        });

    } else {

        yearlyLabel.classList.remove("active-label");
        monthlyLabel.classList.add("active-label");

        billingNotes.forEach(function (note) {
            note.textContent = "Billed monthly";
        });

    }

});


// 3. BASIC / PREMIUM FILTER

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active styling from all buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Highlight selected filter

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Show or hide pricing cards

        pricingCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === cardCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// 4. OPEN PLAN SELECTION MODAL

chooseButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const planName = button.dataset.plan;

        // Find the selected plan's card

        const card = button.closest(".pricing-card");

        const price = card.querySelector(".amount").textContent;

        const isYearly = billingToggle.checked;

        // Update modal content

        selectedPlan.textContent = planName;

        if (isYearly) {

            selectedPrice.textContent = "$" + price + "/year";

        } else {

            selectedPrice.textContent = "$" + price + "/month";

        }

        // Display modal

        planModal.classList.add("show");

        planModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeModal.focus();

    });

});


// 5. CLOSE MODAL FUNCTION

function hideModal() {

    planModal.classList.remove("show");

    planModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Close using close icon

closeModal.addEventListener("click", hideModal);


// Close using Done button

doneButton.addEventListener("click", hideModal);


// Close when clicking outside modal

planModal.addEventListener("click", function (event) {

    if (event.target === planModal) {

        hideModal();

    }

});


// 6. CLOSE MODAL USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        planModal.classList.contains("show")
    ) {

        hideModal();

    }

});
