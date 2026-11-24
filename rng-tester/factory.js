
// Capsule- en factorygegevens
const factoryTypes = {
    factory: {
        name: "Factory",
        luck: 0,
        rollSpeed: 0,
        itemChance: 0
    },
    clover: {
        name: "Clover Factory",
        luck: 0.10,
        rollSpeed: 0,
        itemChance: 0
    },
    number: {
        name: "Number Factory",
        luck: 0,
        rollSpeed: 0.10,
        itemChance: 0
    },
    fourLeaved: {
        name: "Four-leaved Factory",
        luck: 0.44,
        rollSpeed: 0,
        itemChance: 0
    },
    thunder: {
        name: "Thunder Factory",
        luck: 0,
        rollSpeed: 0.50,
        itemChance: 0
    },
    circuit: {
        name: "Circuit Factory",
        luck: 0.30,
        rollSpeed: 0.30,
        itemChance: 0
    },
    potion: {
        name: "Potion Factory",
        luck: 0,
        rollSpeed: 0.10,
        itemChance: 0.25
    }
};

const capsuleChances = {
    Common: {
        factory: 50,
        clover: 10,
        number: 10,
        fourLeaved: 7.5,
        thunder: 7.5,
        circuit: 10,
        potion: 5
    }
};

// Koop een capsule met 10 Common rolls
function buyCapsule(capsuleType) {
    const result = document.getElementById("capsule-result");
    const savedData = localStorage.getItem("rngSave");

    if (!savedData) {
        result.textContent = "No save data found!";
        return;
    }

    if (!["Common", "Rare", "Epic", "Legendary"].includes(capsuleType)) {
        result.textContent = "Unknown capsule type!";
        return;
    }

    let gameData;

    try {
        gameData = JSON.parse(savedData);
    } catch (error) {
        result.textContent = "Your save data could not be read!";
        return;
    }

    if (!gameData.rollsByRarity || !Array.isArray(gameData.rollsByRarity.Common)) {
        result.textContent = "Could not find your Common rolls!";
        return;
    }

    if (gameData.rollsByRarity.Common.length < 10) {
        result.textContent = "Not enough Common rolls! You need 10.";
        return;
    }

    if (!gameData.factoryCapsules || typeof gameData.factoryCapsules !== "object") {
        gameData.factoryCapsules = {
            Common: 0,
            Rare: 0,
            Epic: 0,
            Legendary: 0
        };
    }

    gameData.ownedFactories = Array.isArray(gameData.ownedFactories)
        ? gameData.ownedFactories
        : [];

    gameData.rollsByRarity.Common.splice(0, 10);
    gameData.factoryCapsules[capsuleType] =
        (gameData.factoryCapsules[capsuleType] ?? 0) + 1;

    localStorage.setItem("rngSave", JSON.stringify(gameData));

    result.textContent = "You bought 1 " + capsuleType + " Capsule! Go to your inventory to open it.";
}

// Toon de factories die de speler bezit
function updateOwnedFactories() {
    const inventory = document.getElementById("owned-factories");
    if (!inventory) return;

    const savedData = localStorage.getItem("rngSave");

    if (!savedData) {
        inventory.innerHTML = '<p class="empty-message">You don\'t own any factories yet.</p>';
        return;
    }

    let gameData;

    try {
        gameData = JSON.parse(savedData);
    } catch (error) {
        inventory.innerHTML = '<p class="empty-message">Save data could not be read.</p>';
        return;
    }

    const factories = Array.isArray(gameData.ownedFactories)
        ? gameData.ownedFactories
        : [];

    inventory.innerHTML = "";

    if (factories.length === 0) {
        inventory.innerHTML = '<p class="empty-message">You don\'t own any factories yet.</p>';
        return;
    }

    factories.forEach(function(factoryKey) {
        const factory = factoryTypes[factoryKey];
        if (!factory) return;

        const factoryCard = document.createElement("div");
        factoryCard.classList.add("owned-factory");
        factoryCard.textContent = factory.name;
        inventory.appendChild(factoryCard);
    });
}

// Factory shop openen/sluiten en koopknoppen instellen
document.addEventListener("DOMContentLoaded", function() {
    const openFactoryShop = document.getElementById("open-factory-shop");
    const closeFactoryShop = document.getElementById("close-factory-shop");
    const factoryShopOverlay = document.getElementById("factory-shop-overlay");
    const buyButtons = document.querySelectorAll(".buy-capsule");

    if (openFactoryShop && factoryShopOverlay) {
        openFactoryShop.addEventListener("click", function() {
            factoryShopOverlay.style.display = "flex";
        });
    }

    if (closeFactoryShop && factoryShopOverlay) {
        closeFactoryShop.addEventListener("click", function() {
            factoryShopOverlay.style.display = "none";
        });
    }

    buyButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            buyCapsule(button.dataset.capsule);
        });
    });

    updateOwnedFactories();
});

// document.addEventListener("DOMContentLoaded", function() {

//     const openFactoryShop = document.getElementById("open-factory-shop");
//     const closeFactoryShop = document.getElementById("close-factory-shop");
//     const factoryShopOverlay = document.getElementById("factory-shop-overlay");

//     openFactoryShop.addEventListener("click", function() {
//         factoryShopOverlay.style.display = "flex";
//     });

//     closeFactoryShop.addEventListener("click", function() {
//         factoryShopOverlay.style.display = "none";
//     });

// });
