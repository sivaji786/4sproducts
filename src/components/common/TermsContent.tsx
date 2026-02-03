import { TermsSection } from "../../types/terms";
import {
  Shield, FileText, Scale, UserCheck, AlertCircle, Mail, Truck,
  Lock, Briefcase, CheckSquare, CreditCard, RotateCcw, XCircle,
  Edit3, ShieldAlert, Info, Zap, Heart, AlertTriangle, ExternalLink,
  Copyright, RefreshCw, Gavel
} from "lucide-react";

interface TermsContentProps {
  sections: TermsSection[];
}

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "Shield": return Shield;
    case "FileText": return FileText;
    case "Scale": return Scale;
    case "UserCheck": return UserCheck;
    case "AlertCircle": return AlertCircle;
    case "Mail": return Mail;
    case "Truck": return Truck;
    case "Lock": return Lock;
    case "Briefcase": return Briefcase;
    case "CheckSquare": return CheckSquare;
    case "CreditCard": return CreditCard;
    case "RotateCcw": return RotateCcw;
    case "XCircle": return XCircle;
    case "Edit3": return Edit3;
    case "ShieldAlert": return ShieldAlert;
    case "Info": return Info;
    case "Zap": return Zap;
    case "Heart": return Heart;
    case "AlertTriangle": return AlertTriangle;
    case "ExternalLink": return ExternalLink;
    case "Copyright": return Copyright;
    case "RefreshCw": return RefreshCw;
    case "Gavel": return Gavel;
    default: return FileText;
  }
};

const getColorScheme = (colorScheme?: string) => {
  switch (colorScheme) {
    case "red":
      return "bg-red-50 text-red-600";
    case "orange":
      return "bg-orange-50 text-orange-600";
    case "blue":
      return "bg-blue-50 text-blue-600";
    case "green":
      return "bg-green-50 text-green-600";
    case "yellow":
      return "bg-yellow-50 text-yellow-600";
    case "purple":
      return "bg-purple-50 text-purple-600";
    default:
      return "bg-gray-50 text-gray-600";
  }
};

export function TermsContent({ sections }: TermsContentProps) {
  return (
    <div className="space-y-8">
      {sections.map((section) => {
        const IconComponent = getIconComponent(section.icon);
        const colorScheme = getColorScheme(section.colorScheme);

        return (
          <section key={section.id}>
            <div className="flex items-start gap-4 mb-4">
              <div className={`p-2 rounded-lg mt-1 ${colorScheme} shrink-0`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h2 className="text-gray-900 mb-3 font-bold">{section.title}</h2>

                {section.content && section.content.length > 0 && (
                  <div className="text-gray-700 space-y-3 leading-relaxed">
                    {section.content.map((item: string, idx: number) => (
                      <p key={idx}>{item}</p>
                    ))}
                  </div>
                )}

                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-4 mt-4">
                    {section.subsections.map((subsection: any, subIdx: number) => (
                      <div key={subIdx}>
                        <p className="text-gray-900 mb-2 font-bold">
                          {subsection.title}:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700">
                          {subsection.items.map((item: string, itemIdx: number) => (
                            <li key={itemIdx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
