// Quiz « Les bons réflexes » : tout se passe dans le navigateur.
// Aucune réponse n'est envoyée ni enregistrée (pas de serveur, pas de cookie).
(function () {
  'use strict';

  // "juste" = numéro de la bonne réponse (0, 1 ou 2)
  var questions = [
    { q: 'Vous quittez votre poste quelques minutes. Que faites-vous ?',
      choix: ['Je laisse ma session ouverte, je reviens vite.', 'Je verrouille tout de suite avec Windows + L.', 'J’éteins seulement l’écran.'],
      juste: 1,
      explication: 'Une session restée ouverte laisse un inconnu utiliser le PC. Verrouillez avec Windows + L.' },
    { q: 'Votre PC se comporte bizarrement. Quel est le premier réflexe ?',
      choix: ['Je débranche le câble réseau.', 'Je continue à travailler.', 'J’attends de voir si ça passe.'],
      juste: 0,
      explication: 'Débranchez le câble réseau : le virus ne passe pas aux autres PC. Puis appelez le service informatique.' },
    { q: 'Un e-mail de « votre banque » vous demande votre mot de passe. C’est…',
      choix: ['Normal, il faut répondre vite.', 'Normal, mais je réponds plutôt par SMS.', 'Un faux e-mail : la banque ne demande jamais le mot de passe.'],
      juste: 2,
      explication: 'Votre banque ne vous demande jamais votre mot de passe par e-mail ou par SMS. C’est de l’hameçonnage (phishing).' },
    { q: 'Combien de caractères doit avoir votre mot de passe, au minimum ?',
      choix: ['6 caractères', '8 caractères', '12 caractères'],
      juste: 2,
      explication: 'Au moins 12 caractères. Le système l’impose.' },
    { q: 'Peut-on utiliser le même mot de passe pour tous ses comptes ?',
      choix: ['Oui, c’est plus simple à retenir.', 'Non : un mot de passe différent par compte, avec le gestionnaire de mots de passe.', 'Oui, s’il est assez long.'],
      juste: 1,
      explication: 'Avec le même mot de passe partout, un pirate ouvre tous vos comptes. Utilisez le gestionnaire de mots de passe.' },
    { q: 'Quand faut-il ouvrir le cache de la webcam ?',
      choix: ['Juste pour la visioconférence, puis je le referme.', 'Jamais, la webcam doit rester ouverte.', 'Le matin, et je le referme le soir.'],
      juste: 0,
      explication: 'Un logiciel espion peut vous filmer à votre insu. Ouvrez le cache juste pour la visioconférence, puis refermez-le.' },
    { q: 'Où faut-il sauvegarder vos documents ?',
      choix: ['Seulement sur une clé USB.', 'Sur le bureau du laptop.', 'Sur le serveur.'],
      juste: 2,
      explication: 'Sauvegardez vos documents sur le serveur : si la clé USB est perdue, les documents ne le sont pas.' },
    { q: 'Windows vous demande de redémarrer après une mise à jour. Que faites-vous ?',
      choix: ['J’accepte dès que possible.', 'Je repousse le redémarrage chaque jour.', 'J’annule la mise à jour.'],
      juste: 0,
      explication: 'La mise à jour n’est finie qu’après le redémarrage. Acceptez dès que possible.' },
    { q: 'Vous avez effacé un dossier par erreur. Que faites-vous ?',
      choix: ['Rien, il est perdu pour toujours.', 'Clic droit › Restaurer les versions précédentes.', 'Je le recrée de mémoire.'],
      juste: 1,
      explication: 'L’historique des fichiers est activé : faites un clic droit › Restaurer les versions précédentes.' },
    { q: 'Il y a une fuite de données dans l’entreprise. Que faut-il faire ?',
      choix: ['La garder secrète pour éviter les problèmes.', 'Attendre que quelqu’un d’autre la remarque.', 'Ne rien cacher : la fuite est annoncée au PFPDT.'],
      juste: 2,
      explication: 'Une fuite grave (risque élevé) doit être annoncée au PFPDT (LPD, art. 24). Le service informatique s’en occupe. Ne cachez rien.' }
  ];

  var quiz = document.getElementById('quiz');
  var valider = document.getElementById('valider');
  var zone = document.getElementById('questions');
  var resultat = document.getElementById('resultat');
  var scoreEl = document.getElementById('score');

  function afficher() {
    zone.innerHTML = '';
    questions.forEach(function (item, i) {
      var fs = document.createElement('fieldset');
      var lg = document.createElement('legend');
      lg.textContent = (i + 1) + '. ' + item.q;
      fs.appendChild(lg);
      var div = document.createElement('div');
      div.className = 'choix';
      item.choix.forEach(function (texte, j) {
        var label = document.createElement('label');
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + i;
        input.value = String(j);
        label.appendChild(input);
        label.appendChild(document.createTextNode(texte));
        div.appendChild(label);
      });
      fs.appendChild(div);
      var corr = document.createElement('p');
      corr.className = 'correction';
      corr.hidden = true;
      fs.appendChild(corr);
      zone.appendChild(fs);
    });
  }

  valider.addEventListener('click', function () {
    var score = 0;
    questions.forEach(function (item, i) {
      var fs = zone.children[i];
      var coche = quiz.querySelector('input[name="q' + i + '"]:checked');
      var labels = fs.querySelectorAll('label');
      labels.forEach(function (lab, j) {
        lab.classList.remove('juste', 'faux');
        if (j === item.juste) { lab.classList.add('juste'); }
        else if (coche && Number(coche.value) === j) { lab.classList.add('faux'); }
        lab.querySelector('input').disabled = true;
      });
      var corr = fs.querySelector('.correction');
      var bon = coche && Number(coche.value) === item.juste;
      if (bon) { score++; }
      corr.className = 'correction ' + (bon ? 'ok' : 'ko');
      corr.textContent = (bon ? 'Juste ! ' : (coche ? 'Faux. ' : 'Pas de réponse. ')) + item.explication;
      corr.hidden = false;
    });
    var msg = 'Votre score : ' + score + ' / ' + questions.length + '. ';
    if (score === questions.length) { msg += 'Bravo, vous avez tous les bons réflexes !'; }
    else if (score >= 7) { msg += 'Très bien ! Relisez les corrections en rouge.'; }
    else { msg += 'Relisez les corrections et la FAQ, puis réessayez.'; }
    scoreEl.textContent = msg;
    valider.hidden = true;
    resultat.hidden = false;
    scoreEl.focus();
  });

  document.getElementById('recommencer').addEventListener('click', function () {
    afficher();
    valider.hidden = false;
    resultat.hidden = true;
    window.scrollTo(0, 0);
  });

  afficher();
})();
