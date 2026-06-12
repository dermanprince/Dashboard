/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Camion, Signalement, CommunePerformance } from './types';

export const communesPerformanceInitiales: CommunePerformance[] = [
  { nom: 'Cocody', realise: 89, tendance: 5, couleurHex: '#2E7D32' },
  { nom: 'Marcory', realise: 75, tendance: 2, couleurHex: '#F57C00' },
  { nom: 'Yopougon', realise: 58, tendance: -3, couleurHex: '#FF9800' },
  { nom: 'Abobo', realise: 43, tendance: -7, couleurHex: '#D32F2F' }
];

export const camionsInitiaux: Camion[] = [
  {
    id: 1,
    matricule: "CC-1025-CI",
    nomChauffeur: "Koffi Mensah",
    telephone: "+225 07 48 29 10 32",
    commune: "Cocody",
    statut: "actif",
    coordonnees: { x: 590, y: 190 },
    vitesse: 35,
    niveauDechets: 42,
    carburant: 85,
    capacite: 12,
    equipe: "Koffi & Amadou"
  },
  {
    id: 2,
    matricule: "CC-1082-CI",
    nomChauffeur: "Mamadou Koné",
    telephone: "+225 05 55 93 11 02",
    commune: "Cocody",
    statut: "actif",
    coordonnees: { x: 570, y: 170 },
    vitesse: 40,
    niveauDechets: 15,
    carburant: 92,
    capacite: 12,
    equipe: "Mamadou & Sékou"
  },
  {
    id: 3,
    matricule: "CC-1211-CI",
    nomChauffeur: "Jean-Pierre Kouadio",
    telephone: "+225 01 44 87 55 21",
    commune: "Cocody",
    statut: "actif",
    coordonnees: { x: 620, y: 210 },
    vitesse: 28,
    niveauDechets: 78,
    carburant: 54,
    capacite: 7,
    equipe: "J.P. & Anderson"
  },
  {
    id: 4,
    matricule: "MC-2045-CI",
    nomChauffeur: "Amadou Touré",
    telephone: "+225 07 99 12 44 01",
    commune: "Marcory",
    statut: "actif",
    coordonnees: { x: 530, y: 360 },
    vitesse: 22,
    niveauDechets: 88,
    carburant: 75,
    capacite: 12,
    equipe: "Amadou & Isaac"
  },
  {
    id: 5,
    matricule: "MC-2089-CI",
    nomChauffeur: "Séréké Bamba",
    telephone: "+225 05 12 90 28 47",
    commune: "Marcory",
    statut: "actif",
    coordonnees: { x: 505, y: 385 },
    vitesse: 30,
    niveauDechets: 10,
    carburant: 95,
    capacite: 12,
    equipe: "Séréké & Franck"
  },
  {
    id: 6,
    matricule: "MC-2144-CI",
    nomChauffeur: "Ibrahim Dao",
    telephone: "+225 07 01 77 39 88",
    commune: "Marcory",
    statut: "actif",
    coordonnees: { x: 550, y: 390 },
    vitesse: 18,
    niveauDechets: 62,
    carburant: 40,
    capacite: 7,
    equipe: "Ibrahim & Ousmane"
  },
  {
    id: 7,
    matricule: "YP-3058-CI",
    nomChauffeur: "Kassim Sylla",
    telephone: "+225 07 22 45 81 99",
    commune: "Yopougon",
    statut: "actif",
    coordonnees: { x: 160, y: 210 },
    vitesse: 42,
    niveauDechets: 55,
    carburant: 80,
    capacite: 12,
    equipe: "Kassim & Fabrice"
  },
  {
    id: 8,
    matricule: "YP-3112-CI",
    nomChauffeur: "Oumar Diarra",
    telephone: "+225 05 07 07 23 44",
    commune: "Yopougon",
    statut: "actif",
    coordonnees: { x: 130, y: 240 },
    vitesse: 15,
    niveauDechets: 92,
    carburant: 35,
    capacite: 15,
    equipe: "Oumar & Lassina"
  },
  {
    id: 9,
    matricule: "YP-3211-CI",
    nomChauffeur: "Bakary Doumbia",
    telephone: "+225 01 74 38 49 11",
    commune: "Yopougon",
    statut: "pause",
    coordonnees: { x: 140, y: 190 },
    vitesse: 0,
    niveauDechets: 20,
    carburant: 70,
    capacite: 12,
    equipe: "Bakary & Gnamien"
  },
  {
    id: 10,
    matricule: "YP-3344-CI",
    nomChauffeur: "Yao N'Guessan",
    telephone: "+225 07 88 12 11 02",
    commune: "Yopougon",
    statut: "panne",
    coordonnees: { x: 180, y: 250 },
    vitesse: 0,
    niveauDechets: 80,
    carburant: 45,
    capacite: 12,
    equipe: "Hélicoptère de dépannage requis"
  },
  {
    id: 11,
    matricule: "AB-4029-CI",
    nomChauffeur: "Sékou Sangaré",
    telephone: "+225 05 32 89 00 11",
    commune: "Abobo",
    statut: "actif",
    coordonnees: { x: 360, y: 85 },
    vitesse: 32,
    niveauDechets: 30,
    carburant: 65,
    capacite: 12,
    equipe: "Sékou & Moussa"
  },
  {
    id: 12,
    matricule: "AB-4112-CI",
    nomChauffeur: "Alassane Sow",
    telephone: "+225 07 43 01 22 93",
    commune: "Abobo",
    statut: "actif",
    coordonnees: { x: 330, y: 95 },
    vitesse: 28,
    niveauDechets: 70,
    carburant: 82,
    capacite: 12,
    equipe: "Alassane & Chérif"
  },
  {
    id: 13,
    matricule: "AB-4255-CI",
    nomChauffeur: "Didier Traoré",
    telephone: "+225 01 23 45 67 89",
    commune: "Abobo",
    statut: "pause",
    coordonnees: { x: 350, y: 110 },
    vitesse: 0,
    niveauDechets: 50,
    carburant: 50,
    capacite: 7,
    equipe: "Didier & Roger"
  },
  {
    id: 14,
    matricule: "PL-5012-CI",
    nomChauffeur: "Mathieu Gbon",
    telephone: "+225 07 58 49 33 02",
    commune: "Plateau",
    statut: "actif",
    coordonnees: { x: 410, y: 270 },
    vitesse: 20,
    niveauDechets: 15,
    carburant: 90,
    capacite: 12,
    equipe: "Mathieu & Guy"
  },
  {
    id: 15,
    matricule: "TR-6022-CI",
    nomChauffeur: "Ismaël Diallo",
    telephone: "+225 05 87 23 11 90",
    commune: "Treichville",
    statut: "actif",
    coordonnees: { x: 390, y: 350 },
    vitesse: 35,
    niveauDechets: 40,
    carburant: 72,
    capacite: 12,
    equipe: "Ismaël & Junior"
  }
];

export const signalementsInitiaux: Signalement[] = [
  {
    id: "WA-2024-0847",
    type: "Bac plein",
    description: "Multiples bacs débordant devant l'université principale. Passages piétons bloqués.",
    gravite: "urgent",
    localisation: "Boulevard de l'Université, face Cité Rouge",
    commune: "Cocody",
    coordonnees: { x: 580, y: 200 },
    signaleur: "Mme Christiane A. (Citoyenne)",
    photoType: "bac_vert",
    tempsEcoule: "Il y a 12 min",
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString()
  },
  {
    id: "WA-2024-2019",
    type: "Décharge sauvage",
    description: "Accumulation massive d'emballages plastiques et déchets d'activité commerciale.",
    gravite: "urgent",
    localisation: "Près du Grand Marché de Niangon",
    commune: "Yopougon",
    coordonnees: { x: 120, y: 220 },
    signaleur: "M. Koffi S. (Commerçant)",
    photoType: "decharge_plastique",
    tempsEcoule: "Il y a 24 min",
    createdAt: new Date(Date.now() - 24 * 60 * 1000).toISOString()
  },
  {
    id: "WA-2024-1144",
    type: "Encombrants",
    description: "Gravats de béton et barres de fer déposés sauvagement sur le trottoir.",
    gravite: "urgent",
    localisation: "Zone 4C, Rue des Carrossiers",
    commune: "Marcory",
    coordonnees: { x: 510, y: 370 },
    signaleur: "M. Marc D. (Syndic)",
    photoType: "gravats",
    tempsEcoule: "Il y a 45 min",
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString()
  },
  {
    id: "WA-2024-3402",
    type: "Dépôt sauvage",
    description: "Grand tas de vieux pneus usagés de camions jetés à l'angle du rond-point.",
    gravite: "urgent",
    localisation: "Arrêt Sotra du Rond-point Gendarmerie",
    commune: "Abobo",
    coordonnees: { x: 340, y: 100 },
    signaleur: "M. Adama J. (Riverain)",
    photoType: "pneus_vieux",
    tempsEcoule: "Il y a 1 h",
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString()
  }
];
