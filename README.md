# NOIR — Maison de Parfum

Boutique de parfums Next.js 15, TypeScript, React 19 et Neon PostgreSQL.

## Démarrage

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configurer les variables de `.env.local` avant de démarrer.

## Configuration Neon

1. Dans Neon Console, ouvrir le projet puis **Connect** et copier le pooled connection string.
2. Le placer dans `DATABASE_URL` dans `.env.local` (ne jamais le committer).
3. Exécuter le schéma SQL `db/schema.sql` dans le SQL Editor de Neon.
4. Définir `SESSION_SECRET` avec une valeur aléatoire de 32 caractères minimum.
5. Définir `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12 caractères minimum) et `ADMIN_NAME`.
6. Créer le premier compte Admin :

```bash
npm run db:admin
```

Ouvrir `/admin` pour accéder au back-office. Le compte Admin initial est créé depuis les variables d'environnement. Ne pas utiliser de mot de passe faible.

## Fonctionnalités ajoutées

- Neon PostgreSQL : utilisateurs, produits, variantes, images, commandes, lignes de commande, historique des statuts et avis.
- Authentification client par email/mot de passe (API register/login) avec cookie de session HTTP-only.
- Rôles `admin`, `manager` et `customer`.
- Back-office `/admin` : connexion staff, consultation des commandes, changement de statut, ajout de produits et modération des avis.
- Catalogue public chargé depuis Neon lorsqu'il contient des produits.
- Les commandes de produits Neon sont enregistrées en base, le stock est décrémenté dans une transaction, puis WhatsApp s'ouvre avec le récapitulatif.
- Les demandes WhatsApp gardent le numéro `+212664838263`.

## Limites à terminer avant mise en production

- Ajouter une interface publique complète d'inscription/connexion client et un espace « Mes commandes » (les API d'inscription et connexion sont présentes).
- Compléter l'édition/suppression des produits et la gestion des comptes Manager dans le back-office.
- Ajouter un stockage d'images (S3/Cloudinary ou équivalent) ; pour l'instant, le back-office accepte une URL d'image.
- Les avis sont en attente de modération ; les API publiques de lecture et de création sont disponibles.
- Le catalogue de démonstration intégré au storefront reste un fallback si aucun produit n'est encore enregistré dans Neon.
- Vérifier les prix/variantes et exécuter un build sur l'environnement de déploiement avant publication.

## Sécurité

Ne jamais committer `.env.local`, la chaîne Neon, les secrets de session ou les mots de passe. Utiliser HTTPS en production. Le rôle Manager ne peut pas accéder aux fonctions réservées à Admin.
