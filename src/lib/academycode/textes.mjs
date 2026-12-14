// Textes des ajouts AcademyCode, en français et en anglais (un environnement par langue, décision du 14/12/2026).
// La langue vient du paramètre `?locale=` de l'URL, le même que celui de scratch-gui ; sans lui (ou hors navigateur,
// dans les tests Node), le français. Elle ne change pas pendant la vie de la page : on peut la lire une fois.
// Aucune phrase assemblée par morceaux : chaque message est entier, les valeurs s'insèrent par {nom}.
// Les libellés de l'interface Scratch cités viennent de scratch-l10n (editor/interface/en.json).

export const langue = () => {
    const demandee = new URLSearchParams(globalThis.location?.search ?? '').get('locale') ?? '';
    return /^en(-|_|$)/i.test(demandee) ? 'en' : 'fr';
};

const TEXTES = {
    fr: {
        reseau: 'La connexion est coupée, on réessaie tout seul. Ton travail reste là.',
        verifIndispo: 'La vérification du comportement n’est pas disponible.',
        machineCharge: 'La machine mystère ne s’est pas chargée. Recharge la page.',
        projetRecharge: 'Le projet n\'a pas pu être rechargé.',
        repartirImpossible: 'On n’a pas pu repartir du projet de départ. Ton travail n’a pas changé.',
        retourDefi: 'Retour au défi',
        retourLecon: 'Retour à la leçon',
        projetRechargeOk: 'Ton projet a été rechargé.',
        sauvegarde: 'Projet sauvegardé.',
        revenu: 'Tu es revenu à la leçon. Clique sur « Plein écran » pour agrandir à nouveau.',
        verifEnCours: 'Vérification en cours…',
        structure: 'Structure : {message}',
        comportementEnCours: 'Comportement : test en cours…',
        comportement: 'Comportement : {texte}',
        verifImpossibleMaintenant: 'vérification impossible pour l’instant. Ce n’est pas forcément une erreur de ton ' +
            'jeu : compare-le toi-même à la machine.',
        repartEnCours: 'On repart du projet de départ…',
        voirPreuve: 'Voir ma preuve',
        continuerLecon: 'Continuer la leçon',
        repartirTitre: 'Repartir du projet de départ ?',
        repartirAria: 'Repartir du projet de départ',
        repartirCorps: 'Le travail enregistré pour ce défi sera remplacé par le projet de départ. ' +
            'Tes défis réussis et tes preuves ne changent pas.',
        repartirOui: 'Oui, remplacer mon travail',
        annuler: 'Annuler',
        consignes: 'Consignes',
        deplacerAria: 'Déplacer les consignes (souris, doigt ou flèches du clavier)',
        deplacerTitre: 'Glisse ce bandeau pour déplacer les consignes',
        fermerAria: 'Fermer les consignes',
        verifier: 'Vérifier mon projet',
        titreProjet: 'Mon projet',
        pleinEcran: 'Plein écran',
        repartir: 'Repartir du départ',
        cacher: 'Cacher les consignes',
        voir: 'Voir les consignes',
        // Comportement : raisons (insérées dans les messages ci-dessous)
        raisonVarAbsente: 'le test ne trouve pas de variable « {nom} » dans ton jeu',
        raisonVarMultiple: 'ton jeu a plusieurs variables « {nom} », le test ne sait pas laquelle suivre',
        raisonProjetCharge: 'ton projet ne s’est pas chargé pour le test',
        raisonTropLong: 'le test a pris trop de temps',
        raisonMachine: 'la machine mystère ne s’est pas laissée observer',
        raisonNiveauFige: 'ton niveau ne change jamais pendant le test, quel que soit le score donné ; ' +
            'peut-être que ton jeu ne démarre pas au drapeau vert, ou qu’il ne change de niveau qu’au moment où tu ' +
            'marques un point, et ce test ne peut pas le voir',
        raisonRienNeTombe: 'rien ne tombe dans ton jeu pendant le test',
        raisonCertains: 'pour certains scores, rien ne tombait dans ton jeu au moment de la mesure',
        // Comportement : messages
        conforme: 'Pour les {n} situations testées (des scores de {min} à {max}), ' +
            'ton jeu réagit comme la machine mystère : mêmes niveaux, même vitesse. ' +
            'Le test ne couvre pas tout, mais ta règle tient.',
        impossibleManque: 'Vérification impossible : {raison}. C’est sous ce nom exact que le test la compare à la ' +
            'machine : vérifie son nom, ou crée-la.',
        impossible: 'Vérification impossible : {raison}. ' +
            'Ce n’est pas forcément une erreur de ton jeu : compare-le toi-même à la machine.',
        ecartDepart: 'Juste après le drapeau vert, ton jeu affiche le niveau {enfant} ; la machine, le niveau ' +
            '{machine}. Compare-les au tout début de la partie.',
        ecartCacheNiveau: 'Pour les scores que tu as sans doute essayés, ton jeu et la machine sont d’accord. ' +
            'Mais pour un score plus grand, le niveau n’est pas la même. ' +
            'Essaie d’aller plus loin avec la machine.',
        ecartCacheVitesse: 'Pour les scores que tu as sans doute essayés, ton jeu et la machine sont d’accord. ' +
            'Mais pour un score plus grand, la vitesse n’est pas la même. ' +
            'Essaie d’aller plus loin avec la machine.',
        ecartNiveau: 'Avec un score de {score}, ton jeu affiche le niveau {enfant} ; la machine, le niveau ' +
            '{machine}. Compare-les à ce score-là.',
        ecartPas: 'Avec un score de {score}, ton météore descend de {enfant} pas par image ; ' +
            'celui de la machine, de {machine}. Compare-les à ce score-là.'
    },
    en: {
        reseau: 'The connection dropped, retrying on its own. Your work is still here.',
        verifIndispo: 'The behavior check isn’t available.',
        machineCharge: 'The mystery machine didn’t load. Reload the page.',
        projetRecharge: 'Your project couldn’t be reloaded.',
        repartirImpossible: 'We couldn’t restart from the starting project. Your work hasn’t changed.',
        retourDefi: 'Back to the challenge',
        retourLecon: 'Back to the lesson',
        projetRechargeOk: 'Your project has been reloaded.',
        sauvegarde: 'Project saved.',
        revenu: 'You’re back at the lesson. Click “Full screen” to make it bigger again.',
        verifEnCours: 'Checking…',
        structure: 'Structure: {message}',
        comportementEnCours: 'Behavior: test running…',
        comportement: 'Behavior: {texte}',
        verifImpossibleMaintenant: 'can’t check right now. That doesn’t mean your game is wrong: ' +
            'compare it to the machine yourself.',
        repartEnCours: 'Going back to the starting project…',
        voirPreuve: 'See my proof',
        continuerLecon: 'Continue the lesson',
        repartirTitre: 'Start over from the starting project?',
        repartirAria: 'Start over from the starting project',
        repartirCorps: 'The work saved for this challenge will be replaced by the starting project. ' +
            'Your completed challenges and your proofs don’t change.',
        repartirOui: 'Yes, replace my work',
        annuler: 'Cancel',
        consignes: 'Instructions',
        deplacerAria: 'Move the instructions (mouse, finger or keyboard arrows)',
        deplacerTitre: 'Drag this bar to move the instructions',
        fermerAria: 'Close the instructions',
        verifier: 'Check my project',
        titreProjet: 'My project',
        pleinEcran: 'Full screen',
        repartir: 'Start over',
        cacher: 'Hide the instructions',
        voir: 'Show the instructions',
        raisonVarAbsente: 'the test can’t find a “{nom}” variable in your game',
        raisonVarMultiple: 'your game has several “{nom}” variables, so the test can’t tell which one to follow',
        raisonProjetCharge: 'your project didn’t load for the test',
        raisonTropLong: 'the test took too long',
        raisonMachine: 'the mystery machine couldn’t be observed',
        raisonNiveauFige: 'your level never changes during the test, whatever score is given; ' +
            'maybe your game doesn’t start at the green flag, or only changes level at the moment you score a ' +
            'point, and this test can’t see that',
        raisonRienNeTombe: 'nothing falls in your game during the test',
        raisonCertains: 'for some scores, nothing was falling in your game when it was measured',
        conforme: 'For the {n} situations tested (scores from {min} to {max}), ' +
            'your game reacts like the mystery machine: same levels, same speed. ' +
            'The test doesn’t cover everything, but your rule holds.',
        impossibleManque: 'Can’t check: {raison}. The test compares it to the machine under that exact name: ' +
            'check the name, or create it.',
        impossible: 'Can’t check: {raison}. ' +
            'It isn’t necessarily a mistake in your game: compare it to the machine yourself.',
        ecartDepart: 'Right after the green flag, your game shows level {enfant}; the machine, level {machine}. ' +
            'Compare them at the very start of the game.',
        ecartCacheNiveau: 'For the scores you’ve probably tried, your game and the machine agree. ' +
            'But for a higher score, the level isn’t the same. ' +
            'Try going further with the machine.',
        ecartCacheVitesse: 'For the scores you’ve probably tried, your game and the machine agree. ' +
            'But for a higher score, the speed isn’t the same. ' +
            'Try going further with the machine.',
        ecartNiveau: 'With a score of {score}, your game shows level {enfant}; the machine, level {machine}. ' +
            'Compare them at that score.',
        ecartPas: 'With a score of {score}, your meteor moves down {enfant} steps per frame; ' +
            'the machine’s moves down {machine}. Compare them at that score.'
    }
};

/**
 * Un texte AcademyCode dans la langue de l'éditeur.
 * @param {string} cle - clé du texte
 * @param {object} [valeurs] - valeurs insérées à la place de {nom}
 * @returns {string} le texte
 */
export const t = (cle, valeurs = {}) =>
    TEXTES[langue()][cle].replace(/\{(\w+)\}/g, (_, nom) => String(valeurs[nom]));

export const CLES = {fr: Object.keys(TEXTES.fr), en: Object.keys(TEXTES.en)};
