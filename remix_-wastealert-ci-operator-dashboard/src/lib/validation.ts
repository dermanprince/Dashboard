import { z } from 'zod';

// Schema for personal contact and identity updates
export const personalInfoSchema = z.object({
  firstName: z.string().min(2, { message: "Le prénom doit faire au moins 2 caractères" }),
  lastName: z.string().min(2, { message: "Le nom doit faire au moins 2 caractères" }),
  email: z.string().email({ message: "Veuillez saisir une adresse email professionnelle valide" }),
  phone: z.string().min(10, { message: "Le numéro doit être valide (ex: +225 07 12 34 56 78)" }),
  birthDate: z.string().nullable().optional(),
  gender: z.string().nullable().optional(),
  address: z.string().optional(),
  bio: z.string().max(200, { message: "La biographie ne peut pas dépasser 200 caractères" }).optional()
});

// Schema for professional assignments & operational zone management
export const professionalInfoSchema = z.object({
  company: z.string().optional(),
  companyType: z.string().optional(),
  position: z.string().min(1, { message: "La fonction est obligatoire" }),
  department: z.string().min(1, { message: "Le département est requis" }),
  startDate: z.string().optional(),
  manager: z.string().optional(),
  zones: z.array(z.string()).min(1, { message: "Veuillez sélectionner au moins une zone de responsabilité" }),
  teamSize: z.string().optional()
});

// Schema for strong password changes with validation requirements
export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1, { message: "Le mot de passe actuel est obligatoire" }),
  newPassword: z.string()
    .min(8, { message: "Au moins 8 caractères" })
    .regex(/[A-Z]/, { message: "Au moins une majuscule" })
    .regex(/[a-z]/, { message: "Au moins une minuscule" })
    .regex(/[0-9]/, { message: "Au moins un chiffre" })
    .regex(/[^A-Za-z0-9]/, { message: "Au moins un caractère spécial" }),
  confirmPassword: z.string().min(1, { message: "La confirmation est obligatoire" })
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"]
});

export interface PasswordStrength {
  score: number;
  label: string;
  color: string;
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return { score: 0, label: "Très faible", color: "bg-slate-300" };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  let label = "Très faible";
  let color = "bg-rose-500";

  switch (score) {
    case 1:
      label = "Faible";
      color = "bg-orange-500";
      break;
    case 2:
      label = "Moyen";
      color = "bg-amber-500";
      break;
    case 3:
      label = "Fort";
      color = "bg-emerald-500";
      break;
    case 4:
      label = "Très fort";
      color = "bg-[#2E7D32]";
      break;
    default:
      label = "Très faible";
      color = "bg-rose-500";
  }

  return { score, label, color };
}
