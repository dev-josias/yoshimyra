import AppPolicies from "@/components/privacy/AppPolicies";

export default function PrivacyPolicyFr() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Politique de Confidentialité</h1>

      <p className="mb-4">Dernière mise à jour : 2 juillet 2025</p>

      <AppPolicies language="fr" />

      <p className="mb-4">
        Cette politique décrit comment <strong>Yoshimyra SARL</strong> collecte,
        utilise et protège les données personnelles de ses utilisateurs. Nous
        nous engageons à respecter votre vie privée conformément au Règlement
        Général sur la Protection des Données (RGPD).
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Données collectées</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>Nom, adresse e-mail, informations de facturation</li>
        <li>Adresse IP et données de navigation</li>
        <li>Données techniques liées à l’utilisation de nos services</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        2. Utilisation des données
      </h2>
      <p className="mb-4">Les données collectées sont utilisées pour :</p>
      <ul className="list-disc pl-5 mb-4">
        <li>Fournir et améliorer nos produits et services</li>
        <li>Assurer la facturation et la gestion des paiements via Paddle</li>
        <li>Répondre aux demandes de support ou d’information</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        3. Partage des données
      </h2>
      <p className="mb-4">
        Vos données peuvent être partagées avec :
        <br />
        Notre prestataire de paiement - Nos partenaires techniques de confiance
        (hébergement, analytics)
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Vos droits</h2>
      <p className="mb-4">
        Vous avez le droit de consulter, modifier ou supprimer vos données. Pour
        exercer ces droits, contactez-nous à{" "}
        <a href="mailto:hello@yoshimyra.com" className="underline">
          hello@yoshimyra.com
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Sécurité</h2>
      <p className="mb-4">
        Nous mettons en place des mesures techniques et organisationnelles pour
        protéger vos données.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Cookies</h2>
      <p className="mb-4">
        Notre site utilise des cookies à des fins de statistiques et de
        navigation.
      </p>
    </main>
  );
}
