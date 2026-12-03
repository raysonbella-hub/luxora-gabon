// Catalogue LUXORA — source unique utilisée par la boutique, les pages produit et le panier
// Prix définitifs (décembre 2026). oldPrice = ancien prix affiché, présenté barré.
// images = les deux photos de la fiche produit (la première est aussi utilisée dans les listes).
const LUXORA_PRODUCTS = {
  "creme-collagene-mooyam": {
    name: "Crème Raffermissante au Collagène",
    brand: "MOOYAM",
    tagline: "Visage & contour des yeux, jour et nuit",
    price: 20000,
    oldPrice: 24000,
    image: "images/products/creme-collagene-mooyam.jpg",
    images: [
      "images/products/creme-collagene-mooyam.jpg",
      "images/products/creme-collagene-mooyam-2.jpg"
    ]
  },
  "creme-anticicatrices-mooyam": {
    name: "Crème Anti-Cicatrices",
    brand: "MOOYAM",
    tagline: "Aide à atténuer l'apparence des marques cutanées",
    price: 16000,
    oldPrice: 18000,
    image: "images/products/creme-anticicatrices-mooyam.jpg",
    images: [
      "images/products/creme-anticicatrices-mooyam.jpg",
      "images/products/creme-anticicatrices-mooyam-2.jpg"
    ]
  },
  "serum-eclat-mooyam": {
    name: "Sérum Éclat & Teint Uniforme",
    brand: "MOOYAM",
    tagline: "Pour un teint plus uniforme, en usage ciblé",
    price: 14000,
    oldPrice: 16000,
    image: "images/products/serum-eclat-mooyam.jpg",
    images: [
      "images/products/serum-eclat-mooyam.jpg",
      "images/products/serum-eclat-mooyam-2.jpg"
    ]
  },
  "creme-chaude-mooyam": {
    name: "Crème Chaude Raffermissante",
    brand: "MOOYAM",
    tagline: "Sensation de chaleur, texture ultra-hydratante",
    price: 18000,
    oldPrice: 20000,
    image: "images/products/creme-chaude-mooyam.jpg",
    images: [
      "images/products/creme-chaude-mooyam.jpg",
      "images/products/creme-chaude-mooyam-2.jpg"
    ]
  },
  "booster-fesses-mooyam": {
    name: "Crème Booster Raffermissante",
    brand: "MOOYAM",
    tagline: "Soin ciblé, texture veloutée et hydratante",
    price: 15000,
    oldPrice: 27000,
    image: "images/products/booster-fesses-mooyam.jpg",
    images: [
      "images/products/booster-fesses-mooyam.jpg",
      "images/products/booster-fesses-mooyam-2.jpg"
    ]
  }
};

function formatFCFA(n){
  return n.toLocaleString('fr-FR').replace(/,/g, ' ') + " FCFA";
}
