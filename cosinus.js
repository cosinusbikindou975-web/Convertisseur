function calculer() {
  const taux = parseFloat(document.getElementById('nombre1').value);
  const montantUSD = parseFloat(document.getElementById('nombre2').value);
  const champResultat = document.getElementById('resultat');

  if (isNaN(taux) || isNaN(montantUSD)) {
    champResultat.value = "Veuillez tout remplir";
    return;
  }

  const resultatFC = taux * montantUSD;
  // Formate le nombre avec des espaces pour la lisibilité
  champResultat.value = resultatFC.toLocaleString('fr-FR') + " FC";
}

function reinitialiser() {
  document.getElementById('nombre1').value = '';
  document.getElementById('nombre2').value = '';
  document.getElementById('resultat').value = '';
}