let panier = [];
let total = 0;


function ajouterAuPanier(nom, prix) {
panier.push({ nom, prix });
total += prix;
afficherPanier();
}


function afficherPanier() {
const liste = document.getElementById('liste-panier');
liste.innerHTML = '';


panier.forEach(produit => {
const li = document.createElement('li');
li.textContent = produit.nom + ' - ' + produit.prix + ' FCFA';
liste.appendChild(li);
});


document.getElementById('total').textContent = total;
}


function commander() {
alert('Commande envoyée ! Total : ' + total + ' FCFA');
}