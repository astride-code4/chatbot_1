// Base de connaissances médicales
const medicalKnowledge: { [key: string]: string } = {
  // Symptômes courants
  mal_tete: "Un mal de tête peut avoir plusieurs causes : stress, fatigue, déshydratation ou migraine. Reposez-vous, hydratez-vous et consultez un médecin si cela persiste.",
  fièvre: "La fièvre est généralement une réaction du corps face à une infection. Restez hydraté(e), reposez-vous et consultez un médecin si elle dépasse 39°C ou persiste plus de 3 jours.",
  toux: "Une toux peut être virale, allergique ou due à une irritation. Si elle persiste plus de 2 semaines ou s'accompagne de crachats de sang, consultez un médecin.",
  fatigue: "La fatigue peut être due au stress, manque de sommeil ou une condition médicale. Essayez d'améliorer votre sommeil et votre régime alimentaire. Consultez si cela persiste.",
  nausee: "Les nausées peuvent être causées par une infection gastrique, stress ou médicaments. Évitez les aliments gras et reposez-vous. Consultez un médecin si c'est persistant.",
  douleur: "La douleur est un signal d'alerte du corps. Identifiez la cause et consultez un professionnel de santé pour un diagnostic approprié.",
  
  // Conseils de santé
  santé: "Pour une bonne santé : dormez 7-8h par nuit, faites de l'exercice régulièrement, mangez équilibré et gérez votre stress.",
  sommeil: "Un bon sommeil est essentiel. Établissez une routine, évitez les écrans avant le coucher et maintenez une température confortable.",
  exercice: "L'exercice régulier (30min/jour) renforce le cœur, améliore la santé mentale et aide à maintenir un poids sain.",
  alimentation: "Une alimentation équilibrée inclut fruits, légumes, protéines maigres et grains entiers. Limitez le sucre et les aliments transformés.",
  
  // Maladies courantes
  covid: "Le COVID-19 se propage par gouttelettes. Symptômes : fièvre, toux, fatigue. Isolez-vous si vous êtes positif et consultez un médecin si respiratoire difficile.",
  grippe: "La grippe cause fièvre, toux et fatigue. Reposez-vous, hydratez-vous et consultez un médecin pour un traitement antiviral si nécessaire.",
  rhume: "Le rhume est viral et disparaît généralement en 7-10 jours. Reposez-vous, hydratez-vous et utilisez des remèdes contre les symptômes.",
  diabète: "Le diabète nécessite une gestion de la glycémie. Consultez un endocrinologue, suivez un régime spécifique et faites du monitoring régulier.",
  hypertension: "L'hypertension augmente le risque cardiaque. Contrôlez votre tension, réduisez le sel, faites de l'exercice et prenez vos médicaments.",
  
  // Questions générales
  urgence: "En cas d'urgence (douleur thoracique, difficultés respiratoires, perte de conscience), appelez les services d'urgence (15 ou 112).",
  medicament: "Toujours prendre les médicaments selon la prescription. Respectez les dosages et les horaires. Consultez votre pharmacien pour les interactions.",
  allergie: "Une allergie est une réaction du système immunitaire. Identifiez l'allergène et évitez-le. Un allergologue peut faire des tests.",

  merci:"c'est un plaisir de vous aider."
};

// Fonction pour trouver une réponse pertinente
const findMedicalResponse = (userMessage: string): string => {
  const lowercaseMsg = userMessage.toLowerCase();
  
  // Chercher dans la base de connaissances
  for (const [keyword, response] of Object.entries(medicalKnowledge)) {
    if (lowercaseMsg.includes(keyword)) {
      return response;
    }
  }
  
  // Réponse par défaut
  return "Je suis un assistant médical éducatif. Pour des questions spécifiques sur votre santé, consultez un professionnel de santé. Comment puis-je vous aider ?";
};

// API Hugging Face pour des réponses IA avancées (optionnel)
export const getMedicalAIResponse = async (userMessage: string): Promise<string> => {
  // D'abord, vérifier la base de connaissances
  const knowledgeResponse = findMedicalResponse(userMessage);
  
  // Si pas de réponse spécifique, utiliser Hugging Face (nécessite une clé API)
  // Pour maintenant, on retourne la réponse de la base de connaissances
  return knowledgeResponse;
};

// Alternative : utiliser Hugging Face API si clé disponible
export const getMedicalAIResponseWithHF = async (
  userMessage: string,
  apiKey?: string
): Promise<string> => {
  if (!apiKey) {
    return findMedicalResponse(userMessage);
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1",
      {
        headers: { Authorization: `Bearer ${apiKey}` },
        method: "POST",
        body: JSON.stringify({
          inputs: `Tu es un assistant médical professionnel et bienveillant. Réponds à cette question de manière claire et éducative: ${userMessage}`,
          parameters: { max_length: 200 },
        }),
      }
    );

    if (!response.ok) {
      return findMedicalResponse(userMessage);
    }

    const result = await response.json();
    return result[0]?.generated_text || findMedicalResponse(userMessage);
  } catch (error) {
    console.error("Erreur API HF:", error);
    return findMedicalResponse(userMessage);
  }
};
