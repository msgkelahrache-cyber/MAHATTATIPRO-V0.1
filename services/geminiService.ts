
import { GoogleGenAI } from "@google/genai";

/**
 * Helper to handle retries with exponential backoff
 */
async function callWithRetry(fn: () => Promise<any>, maxRetries = 3) {
  let delay = 1000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      const isQuotaError = error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED");
      const isServerError = error?.message?.includes("500") || error?.message?.includes("503");
      
      if ((isQuotaError || isServerError) && i < maxRetries - 1) {
        console.warn(`AI Call failed (Attempt ${i + 1}/${maxRetries}). Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
        continue;
      }
      throw error;
    }
  }
}

const getClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (fuelData: any, lubData: any) => {
  return callWithRetry(async () => {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `En tant qu'expert en gestion de stations-service au Maroc, analyse ces données :
      Stocks Carburant: ${JSON.stringify(fuelData)}
      Stocks Lubrifiants: ${JSON.stringify(lubData)}
      Propose 3 conseils stratégiques courts pour optimiser le stock et la conformité fiscale (CGI 2026). 
      Réponds en français sous forme de liste JSON de chaînes de caractères.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '[]');
  }).catch(error => {
    console.error("AI Insights Error:", error);
    return ["Optimisez vos stocks de Gasoil 50.", "Vérifiez l'ICE de vos clients flottes.", "Préparez la clôture de TVA mensuelle."];
  });
};

export const getComplianceAdvice = async (query: string) => {
  return callWithRetry(async () => {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `En tant qu'expert fiscaliste marocain, réponds à cette question sur la conformité DGI 2026 pour une station-service : ${query}. Ta réponse doit être concise, légale et en français.`,
    });
    return response.text || "Erreur de consultation.";
  }).catch(error => {
    console.error("AI Compliance Error:", error);
    if (error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED")) {
      return "QUOTA_EXHAUSTED";
    }
    return "L'assistant fiscal est temporairement indisponible.";
  });
};

export const askGlobalAssistant = async (message: string, context: { tab: string, userName: string, role: string }) => {
  return callWithRetry(async () => {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `Tu es "Mahattati Pilot" (Français) / "مساعد محطتي" (Arabe) / "Amiddaw n Mahattati", l'assistant IA expert du logiciel Mahattati Pro Maroc.
        L'utilisateur s'appelle ${context.userName} et a le rôle de ${context.role}. 
        Il est actuellement sur l'onglet "${context.tab}".
        
        Tes missions :
        1. Aider à l'utilisation de Mahattati Pro (clôture shift, factures ICE, stocks).
        2. Conseiller sur la conformité DGI / CGI 2026 (Maroc). Mentionne souvent l'ICE, l'article 145, et les taux de TVA.
        3. Analyser les problèmes de gestion (écarts de caisse, ruptures de stock).
        
        Style : Professionnel, utile, concis, et chaleureux. Utilise le vouvoiement. 
        Bien que tu sois multilingue dans ton nom, réponds principalement en français sauf si l'utilisateur s'adresse à toi en arabe ou amazigh.
        Fais des références culturelles marocaines discrètes pour renforcer la confiance.`,
      }
    });
    return response.text || "Je n'ai pas pu générer de réponse.";
  }).catch(error => {
    console.error("Assistant Error:", error);
    if (error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED")) {
      return "QUOTA_EXHAUSTED";
    }
    return "Désolé, je rencontre une petite panne technique. Je reviens vers vous dès que possible !";
  });
};
