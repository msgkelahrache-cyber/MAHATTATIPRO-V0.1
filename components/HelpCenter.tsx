
import React, { useState } from 'react';
import { 
  HelpCircle, BookOpen, ChevronRight, ChevronLeft, 
  Fuel, ClipboardCheck, ShoppingCart, Truck, Receipt, 
  ShieldCheck, Landmark, Droplets, Info, ArrowLeftRight, Database, FileSpreadsheet
} from 'lucide-react';

const HelpCenter: React.FC = () => {
  const [lang, setLang] = useState<'FR' | 'AR'>('FR');

  const content = {
    FR: {
      title: "Centre d'Aide & Guide d'Utilisation",
      subtitle: "Apprenez à maîtriser PetrolHub Pro étape par étape",
      sections: [
        {
          id: 'dashboard',
          title: "Tableau de Bord & Vision Globale",
          icon: BookOpen,
          steps: [
            "Consultez vos chiffres clés (CA, Volumes, TVA) en temps réel.",
            "Utilisez l'IA (Business Insights) pour anticiper vos besoins en stock.",
            "Surveillez les graphiques de performance hebdomadaire."
          ]
        },
        {
          id: 'shift',
          title: "Procédure de Clôture (Shift)",
          icon: ClipboardCheck,
          steps: [
            "Étape 1 : Saisissez les nouveaux index des pompes.",
            "Étape 2 : Enregistrez les ventes Boutique & Lavage.",
            "Étape 3 : Saisissez les bons de crédit et les frais payés par la caisse.",
            "Étape 4 : Comptez et saisissez le cash réel, les TPE et les cartes flotte.",
            "L'écart de caisse est calculé automatiquement avant validation."
          ]
        },
        {
          id: 'migration',
          title: "Migration depuis Excel / Autre Logiciel",
          icon: ArrowLeftRight,
          steps: [
            "Préparez vos lubrifiants sur Excel avec 5 colonnes : Code, Nom, Marque, Prix, Seuil Alerte.",
            "Exportez votre fichier au format .CSV (Séparateur point-virgule).",
            "Initialisez vos cuves en effectuant un jaugeage réel précis avant le premier shift.",
            "Reportez les soldes (encours) de vos clients flottes pour garder une comptabilité exacte.",
            "Utilisez le module 'Import CSV' dans l'onglet Configuration > Lubrifiants."
          ]
        },
        {
          id: 'sales',
          title: "Ventes & Facturation Clients",
          icon: ShoppingCart,
          steps: [
            "Gérez vos Devis, Bons de Livraison (BL) et Factures.",
            "Pour les entreprises, n'oubliez pas de renseigner l'ICE.",
            "Utilisez le bouton '+' pour ajouter un client (Zouboune) instantanément.",
            "Imprimez vos factures certifiées conformes au CGI 2026."
          ]
        },
        {
          id: 'compliance',
          title: "Conformité Fiscale (DGI)",
          icon: ShieldCheck,
          steps: [
            "Toute vente > 10.000 MAD doit être réglée par chèque ou virement.",
            "L'ICE est obligatoire pour la récupération de TVA de vos clients.",
            "Les taux de TVA (10% carburant, 20% lubrifiants) sont gérés par le système.",
            "Archivez vos rapports journaliers pour vos déclarations mensuelles."
          ]
        }
      ]
    },
    AR: {
      title: "مركز المساعدة ودليل الاستخدام",
      subtitle: "تعلم كيفية إتقان PetrolHub Pro خطوة بخطوة",
      sections: [
        {
          id: 'dashboard',
          title: "لوحة القيادة والرؤية الشاملة",
          icon: BookOpen,
          steps: [
            "تتبع أرقام معاملاتك (رقم الأعمال، الأحجام، الضريبة) في الوقت الفعلي.",
            "استخدم الذكاء الاصطناعي للتنبؤ باحتياجاتك من المخزون.",
            "راقب رسوم الأداء الأسبوعية الخاصة بمحطتك."
          ]
        },
        {
          id: 'shift',
          title: "إجراءات إغلاق النوبة (فترة العمل)",
          icon: ClipboardCheck,
          steps: [
            "الخطوة 1: أدخل عدادات المضخات الجديدة (Index).",
            "الخطوة 2: سجل مبيعات المتجر وغسيل السيارات.",
            "الخطوة 3: أدخل سندات الائتمان (Crédit) والمصاريف المدفوعة من الصندوق.",
            "الخطوة 4: أدخل النقد الفعلي، البطاقات البنكية، وبطاقات الأسطول.",
            "يتم حساب فارق الصندوق تلقائيًا قبل التأكيد النهائي للنوبة."
          ]
        },
        {
          id: 'migration',
          title: "الهجرة من Excel أو برامج أخرى",
          icon: ArrowLeftRight,
          steps: [
            "قم بإعداد قائمة الزيوت على Excel بخمسة أعمدة: الرمز، الاسم، العلامة التجارية، الثمن، حد التنبيه.",
            "قم بتصدير الملف بصيغة .CSV لاستيراده بسرعة.",
            "قم بقياس مستوى الوقود في الخزانات بدقة قبل بدء أول نوبة عمل.",
            "أدخل أرصدة الزبناء (الباقي استخلاصه) لضمان استمرارية الحسابات.",
            "استخدم خاصية 'Import CSV' في إعدادات الزيوت والشحوم."
          ]
        },
        {
          id: 'sales',
          title: "المبيعات وفواتير الزبناء",
          icon: ShoppingCart,
          steps: [
            "قم بإدارة عروض الأسعار، سندات التسليم (BL) والفواتير.",
            "بالنسبة للمقاولات، لا تنس إدخال رقم التعريف الموحد (ICE).",
            "استخدم زر '+' لإضافة زبون جديد في قاعدة البيانات على الفور.",
            "اطبع فواتيرك المعتمدة والمتوافقة مع القوانين الضريبية 2026."
          ]
        },
        {
          id: 'compliance',
          title: "الامتثال الضريبي (مديرية الضرائب)",
          icon: ShieldCheck,
          steps: [
            "أي معاملة تتجاوز 10,000 درهم يجب أن تُدفع بشيك باردي أو تحويل بنكي.",
            "رقم ICE إلزامي لتمكين زبنائكم من استرداد الضريبة على القيمة المضافة.",
            "يتم تطبيق نسب الضريبة (10% للمحروقات، 20% للزيوت) تلقائيًا حسب القانون.",
            "احتفظ بتقاريرك اليومية لتسهيل التصريحات الضريبية الشهرية."
          ]
        }
      ]
    }
  };

  const current = lang === 'FR' ? content.FR : content.AR;
  const isRtl = lang === 'AR';

  return (
    <div className={`space-y-8 animate-in fade-in duration-700 ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header with language selector */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
            {current.title}
          </h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            {current.subtitle}
          </p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl shrink-0 shadow-inner">
          <button 
            onClick={() => setLang('FR')} 
            className={`px-8 py-3 rounded-xl font-black text-xs transition-all ${lang === 'FR' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Français
          </button>
          <button 
            onClick={() => setLang('AR')} 
            className={`px-8 py-3 rounded-xl font-black text-xs transition-all ${lang === 'AR' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            العربية (المغرب)
          </button>
        </div>
      </div>

      {/* Warning Box */}
      <div className="bg-indigo-900 text-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white/10 p-5 rounded-[2rem] border border-white/20">
               <Database className="w-12 h-12 text-indigo-400" />
            </div>
            <div>
               <h4 className="text-xl font-black italic tracking-tight uppercase mb-2">
                 {lang === 'FR' ? "Migration de données sécurisée" : "هجرة البيانات بطريقة آمنة"}
               </h4>
               <p className="text-indigo-200 text-sm leading-relaxed max-w-2xl opacity-80">
                 {lang === 'FR' 
                   ? "Passer d'Excel ou d'un ancien logiciel vers PetrolHub Pro est simple. Suivez nos modèles de fichiers pour importer vos lubrifiants et clients en quelques secondes."
                   : "الانتقال من Excel أو برامج أخرى إلى PetrolHub Pro هو أمر بسيط. اتبع نماذج الملفات لدينا لاستيراد قائمة الزيوت والزبناء في ثوانٍ معدودة."
                 }
               </p>
            </div>
         </div>
         <div className="absolute -right-20 -bottom-20 opacity-5">
            <FileSpreadsheet size={300} />
         </div>
      </div>

      {/* Guide Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {current.sections.map((section, idx) => (
          <div key={section.id} className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-slate-100 group hover:shadow-xl transition-all relative overflow-hidden">
            <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} p-10 opacity-5 group-hover:scale-110 transition-transform duration-700`}>
              <section.icon size={150} />
            </div>

            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className={`p-4 rounded-2xl shadow-xl ${section.id === 'migration' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'}`}>
                <section.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase italic tracking-tighter text-slate-900">{section.title}</h3>
            </div>

            <div className="space-y-4 relative z-10">
              {section.steps.map((step, sIdx) => (
                <div key={sIdx} className="flex gap-4 items-start group/item">
                  <div className={`w-6 h-6 rounded-full ${lang === 'FR' ? 'bg-indigo-50 text-indigo-600' : 'bg-amber-50 text-amber-600'} flex items-center justify-center text-[10px] font-black shrink-0 border border-slate-100`}>
                    {sIdx + 1}
                  </div>
                  <p className="text-sm font-bold text-slate-600 leading-relaxed group-hover/item:text-slate-900 transition-colors">{step}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-[3rem] p-10 flex flex-col md:flex-row justify-center items-center gap-12 no-print">
         <div className="flex items-center gap-4">
            <Info className="text-slate-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
               {lang === 'FR' ? "PetrolHub Pro Version Cloud 2026.04" : "PetrolHub Pro النسخة السحابية 2026.04"}
            </span>
         </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;700;900&display=swap');
        .font-arabic {
          font-family: 'Noto Sans Arabic', 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
};

export default HelpCenter;
