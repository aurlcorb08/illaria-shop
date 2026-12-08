// Un seul endroit a modifier si une regle change

// Categories affichées sur l'accueil et dans les filtres de la boutique
export const CATEGORIES = [
    { id: 'mode', label: 'Mode', emoji: '👗', hue: 330 },
    { id: 'tech', label: 'High-Tech', emoji: '🎧', hue: 225 },
    { id: 'maison', label: 'Maison', emoji: '🛋', hue: 28 },
    { id: 'beaute', label: 'Beauté', emoji: '💄', hue: 350 },
    { id: 'sport', label: 'Sport', emoji: '⚽', hue: 150 },
    { id: 'livres', label: 'Livres', emoji: '📚', hue: 265 },
];

// Livraison offerte à partir de ce montant (en EUR)
export const FREE_SHIPPING_FROM = 50000;
export const SHIPPING_FEE = 2000;

// codes promo: percent >> = reduction en % << freeShipping >> = livraison offerte.
export const COUPONS = {
    ILARIA10: { type:'percent', value: 10, label: '10% de reduction'},
    LIVRAISON: { type:'freeShipping', label: 'Livraison offerte'},
};

// Pays de livraisons disponibles
export const CITIES = ['France', 'Belgique', 'Espagne', 'Italie', 'Luxembourg', 'Allemagne'];

// Méthodes de paiement
export const PAYEMENT_METHODS = [
    { id: 'cash', label: 'Paiement à la livraison' },
    { id: 'paypal', label: 'PayPal' },
    { id: 'applepay', label: 'apple Pay' },
];

// Taille d'une page de resultats dans la boutique
export const PAGE_SIZE = 8;