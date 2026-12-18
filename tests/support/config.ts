import { config } from 'dotenv';

// En local, les variables viennent du fichier .env (jamais commité).
// En CI, elles viennent des secrets GitHub Actions (voir le workflow).
config({ quiet: true });

export const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com/';

// Aucun mot de passe dans le dépôt : il est lu dans l'environnement.
export function motDePasse(): string {
  const valeur = process.env.SAUCE_PASSWORD;
  if (!valeur) {
    throw new Error(
      'SAUCE_PASSWORD est vide. En local : copier .env.example en .env et le compléter. ' +
        'En CI : ajouter le secret SAUCE_PASSWORD au dépôt. Voir README.md.',
    );
  }
  return valeur;
}
