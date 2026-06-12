import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function SecurityInfo() {
  const handleLegalClick = (e: React.MouseEvent, type: string) => {
    e.preventDefault();
    alert(`Redirection vers la page fictive : ${type}`);
  };

  return (
    <div className="w-full mt-6 text-center space-y-2">
      <div className="flex items-center justify-center gap-1.5 text-xs text-[#757575] font-normal leading-none">
        <ShieldCheck className="w-4 h-4 text-[#4CAF50] stroke-[2]" aria-hidden="true" />
        <span>Connexion sécurisée SSL</span>
      </div>
      
      <div className="flex items-center justify-center gap-2 text-[11px] text-[#757575] font-normal">
        <a 
          href="#privacy" 
          onClick={(e) => handleLegalClick(e, "Politique de confidentialité")}
          className="hover:text-[#2E7D32] hover:underline transition-colors focus:outline-none focus:ring-1 focus:ring-[#2E7D32] rounded"
        >
          Politique de confidentialité
        </a>
        <span className="text-[#E0E0E0]" aria-hidden="true">•</span>
        <a 
          href="#terms" 
          onClick={(e) => handleLegalClick(e, "Conditions d'utilisation")}
          className="hover:text-[#2E7D32] hover:underline transition-colors focus:outline-none focus:ring-1 focus:ring-[#2E7D32] rounded"
        >
          Conditions d'utilisation
        </a>
      </div>
    </div>
  );
}
