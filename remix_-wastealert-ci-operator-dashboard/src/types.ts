/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TruckStatus = 'actif' | 'pause' | 'panne';

export interface Camion {
  id: number;
  matricule: string;
  nomChauffeur: string;
  telephone: string;
  commune: string;
  statut: TruckStatus;
  coordonnees: { x: number; y: number };
  targetCoordonnees?: { x: number; y: number };
  vitesse: number; // km/h
  niveauDechets: number; // % (0-100)
  carburant: number; // % (0-100)
  capacite: number; // tonnes (ex: 12)
  equipe: string; // Nom des équipiers (ex: "Sékou & Koffi")
}

export type TicketGravity = 'urgent' | 'moyen' | 'resolu';
export type TicketType = 'Bac plein' | 'Décharge sauvage' | 'Encombrants' | 'Dépôt sauvage';

export interface Signalement {
  id: string;
  type: TicketType;
  description: string;
  gravite: TicketGravity;
  localisation: string;
  commune: string;
  coordonnees: { x: number; y: number };
  signaleur: string;
  photoType: 'bac_vert' | 'decharge_plastique' | 'gravats' | 'pneus_vieux';
  tempsEcoule: string;
  createdAt: string;
  assignedTruckId?: number;
}

export interface CommunePerformance {
  nom: string;
  realise: number; // % (0-100)
  tendance: number; // ex: +5 (pour +5%) ou -3
  couleurHex: string;
}

export interface NotificationLog {
  id: string;
  type: 'alert' | 'info' | 'success';
  message: string;
  temps: string;
  lu: boolean;
  createdAt?: string;
}
