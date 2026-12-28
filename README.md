# NOIR — Maison de Parfum

Boutique de parfums responsive construite avec Next.js, TypeScript et React.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000

## Fonctionnalités

- Collections : Homme, Femme, Oriental et Unisexe.
- Catalogue responsive avec visuels de parfums.
- Choix du format 20 ml, 30 ml ou 50 ml et de la quantité.
- Préparation et envoi de la commande vers WhatsApp : 0664838263.
- Message de remerciement après l'ouverture de WhatsApp.
- Langue initiale : français sur iPhone/iPad, arabe sur Android et autres appareils. Le visiteur peut changer la langue avec le bouton de langue.
- Design monochrome noir et blanc.

## Personnalisation avant mise en production

Les produits, images et prix du catalogue dans `components/storefront.tsx` sont des exemples de démonstration. Remplacer les références et prix par le catalogue réel avant publication. Les prix sont calculés proportionnellement à partir du tarif de démonstration 30 ml.

Le formulaire transmet une demande via WhatsApp, sans paiement en ligne ni base de données. Les commandes sont confirmées manuellement par WhatsApp.
