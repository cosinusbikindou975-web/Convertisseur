// Fonction pour cosinus.html (USD -> FC)
function calculer() {
  const taux = parseFloat(document.getElementById('nombre1').value);
  const montantUSD = parseFloat(document.getElementById('nombre2').value);
  const champResultat = document.getElementById('resultat');

  if (isNaN(taux) || isNaN(montantUSD) || taux <= 0) {
    champResultat.value = "Entrée invalide";
    return;
  }

  const resultatFC = taux * montantUSD;
  champResultat.value = resultatFC.toLocaleString('fr-FR') + " FC";
}

// Fonction pour sinus.html (FC -> USD)
function calcule() {
  const taux = parseFloat(document.getElementById('nombre1').value);
  const montantFC = parseFloat(document.getElementById('nombre2').value);
  const champResultat = document.getElementById('resultat');

  if (isNaN(taux) || isNaN(montantFC) || taux <= 0) {
    champResultat.value = "Entrée invalide";
    return;
  }

  const resultatUSD = montantFC / taux;
  // Affiche le résultat avec 2 décimales pour les dollars
  champResultat.value = resultatUSD.toFixed(2) + " $";
}

// Fonction globale pour vider les champs
function reinitialiser() {
  document.getElementById('nombre1').value = '';
  document.getElementById('nombre2').value = '';
  document.getElementById('resultat').value = '';
}