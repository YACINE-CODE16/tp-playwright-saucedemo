import { config } from 'dotenv';

config({ quiet: true });

export const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com/';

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
