// Données initiales du panier
const cartData = [
    {
        id: 1,
        name: 'Laptop',
        price: 799.99,
        quantity: 1,
        liked: false
    },
    {
        id: 2,
        name: 'Souris Wireless',
        price: 29.99,
        quantity: 2,
        liked: false
    },
    {
        id: 3,
        name: 'Clavier Mécanique',
        price: 149.99,
        quantity: 1,
        liked: true
    },
    {
        id: 4,
        name: 'Écran 27"',
        price: 299.99,
        quantity: 1,
        liked: false
    },
    {
        id: 5,
        name: 'Casque Audio',
        price: 199.99,
        quantity: 1,
        liked: false
    }
];

// Initialiser le panier au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateTotal();
});

/**
 * Affiche les articles du panier dans le tableau
 */
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    // Vérifier si le panier est vide
    if (cartData.length === 0) {
        cartItemsContainer.innerHTML = '<tr><td colspan="6" class="empty-message">Votre panier est vide</td></tr>';
        return;
    }

    // Générer les lignes du tableau
    cartItemsContainer.innerHTML = cartData.map(item => `
        <tr data-item-id="${item.id}">
            <td class="product-name">${item.name}</td>
            <td class="price">${item.price.toFixed(2)} €</td>
            <td>
                <div class="quantity-control">
                    <button class="btn-quantity btn-decrease" data-item-id="${item.id}">−</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" data-item-id="${item.id}" min="1">
                    <button class="btn-quantity btn-increase" data-item-id="${item.id}">+</button>
                </div>
            </td>
            <td class="total-item">${(item.price * item.quantity).toFixed(2)} €</td>
            <td>
                <button class="like-btn ${item.liked ? 'liked' : ''}" data-item-id="${item.id}" title="Ajouter aux favoris">
                    ${item.liked ? '❤️' : '🤍'}
                </button>
            </td>
            <td>
                <button class="delete-btn" data-item-id="${item.id}">Supprimer</button>
            </td>
        </tr>
    `).join('');

    // Ajouter les event listeners
    attachEventListeners();
}

/**
 * Attache les event listeners aux boutons du panier
 */
function attachEventListeners() {
    // Événements pour les boutons + et -
    document.querySelectorAll('.btn-increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            increaseQuantity(itemId);
        });
    });

    document.querySelectorAll('.btn-decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            decreaseQuantity(itemId);
        });
    });

    // Événements pour l'input de quantité (changement direct)
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            const newQuantity = parseInt(e.target.value);
            
            // Valider la quantité
            if (newQuantity < 1) {
                e.target.value = 1;
                updateQuantity(itemId, 1);
            } else {
                updateQuantity(itemId, newQuantity);
            }
        });
    });

    // Événements pour les boutons supprimer
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            deleteItem(itemId);
        });
    });

    // Événements pour les boutons favoris
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            toggleLike(itemId);
        });
    });
}

/**
 * Augmente la quantité d'un article
 */
function increaseQuantity(itemId) {
    const item = cartData.find(i => i.id === itemId);
    if (item) {
        item.quantity++;
        updateQuantityDisplay(itemId, item.quantity);
    }
}

/**
 * Diminue la quantité d'un article
 */
function decreaseQuantity(itemId) {
    const item = cartData.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateQuantityDisplay(itemId, item.quantity);
    }
}

/**
 * Met à jour la quantité d'un article
 */
function updateQuantity(itemId, newQuantity) {
    const item = cartData.find(i => i.id === itemId);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        renderCart();
        updateTotal();
    }
}

/**
 * Met à jour l'affichage de la quantité et le total
 */
function updateQuantityDisplay(itemId, quantity) {
    // Mettre à jour l'input de quantité
    const input = document.querySelector(`.quantity-input[data-item-id="${itemId}"]`);
    if (input) {
        input.value = quantity;
    }
    
    // Mettre à jour le total de l'article
    const item = cartData.find(i => i.id === itemId);
    const row = document.querySelector(`tr[data-item-id="${itemId}"]`);
    if (row) {
        const totalCell = row.querySelector('.total-item');
        totalCell.textContent = (item.price * quantity).toFixed(2) + ' €';
    }
    
    // Mettre à jour le total global
    updateTotal();
}

/**
 * Supprime un article du panier
 */
function deleteItem(itemId) {
    const index = cartData.findIndex(item => item.id === itemId);
    if (index > -1) {
        const itemName = cartData[index].name;
        cartData.splice(index, 1);
        
        // Réafficher le panier
        renderCart();
        updateTotal();
        
        // Message de confirmation (optionnel)
        console.log(`"${itemName}" a été supprimé du panier`);
    }
}

/**
 * Bascule l'état "favori" d'un article
 */
function toggleLike(itemId) {
    const item = cartData.find(i => i.id === itemId);
    if (item) {
        item.liked = !item.liked;
        
        // Mettre à jour le bouton favori
        const likeBtn = document.querySelector(`.like-btn[data-item-id="${itemId}"]`);
        if (likeBtn) {
            likeBtn.textContent = item.liked ? '❤️' : '🤍';
            likeBtn.classList.toggle('liked', item.liked);
        }
    }
}

/**
 * Calcule et met à jour le total du panier
 */
function updateTotal() {
    // Calculer le sous-total
    const subtotal = cartData.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // Calculer la TVA (20%)
    const tax = subtotal * 0.20;

    // Calculer le total
    const total = subtotal + tax;

    // Mettre à jour l'affichage
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Événement pour le bouton de validation
document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cartData.length === 0) {
                alert('Votre panier est vide!');
            } else {
                const total = document.getElementById('total').textContent;
                alert(`Commande confirmée! Total: ${total} €`);
                console.log('Articles commandés:', cartData);
            }
        });
    }
});
