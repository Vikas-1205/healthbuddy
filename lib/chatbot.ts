export type ChatResponse = {
    text: string;
    specialty?: string;
    action?: "recommend_doctor" | "general_advice";
};

const KEYWORDS: Record<string, string> = {
    // English
    "headache": "Neurologist",
    "migraine": "Neurologist",
    "dizziness": "Neurologist",
    "chest pain": "Cardiologist",
    "heart": "Cardiologist",
    "palpitations": "Cardiologist",
    "skin": "Dermatologist",
    "rash": "Dermatologist",
    "acne": "Dermatologist",
    "itching": "Dermatologist",
    "stomach": "Gastroenterologist",
    "digestion": "Gastroenterologist",
    "acid": "Gastroenterologist",
    "bone": "Orthopedic",
    "joint": "Orthopedic",
    "fracture": "Orthopedic",
    "fever": "General Physician",
    "cold": "General Physician",
    "cough": "General Physician",
    "flu": "General Physician",

    // Hindi / Hinglish
    "sar dard": "Neurologist",
    "sar": "Neurologist",
    "chakar": "Neurologist",
    "dil": "Cardiologist",
    "chaati": "Cardiologist",
    "ghabrahat": "Cardiologist",
    "khujli": "Dermatologist",
    "daane": "Dermatologist",
    "twacha": "Dermatologist",
    "pet": "Gastroenterologist",
    "kabj": "Gastroenterologist",
    "gas": "Gastroenterologist",
    "haddi": "Orthopedic",
    "jod": "Orthopedic",
    "bukhar": "General Physician",
    "zukam": "General Physician",
    "khansi": "General Physician",
    "sardi": "General Physician"
};

export async function analyzeSymptom(message: string): Promise<ChatResponse> {
    // Simulate AI delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const lowerMsg = message.toLowerCase();

    // 1. Check for greeting
    if (lowerMsg.match(/^(hi|hello|hey|namaste|hola)/)) {
        return {
            text: "Namaste! I am your HealthBuddy AI. Tell me your symptoms in English or Hindi (e.g., 'I have fever' or 'Mujhe bukhar hai'), and I will suggest the right doctor.",
            action: "general_advice"
        };
    }

    // 2. Keyword Matching
    for (const [keyword, specialty] of Object.entries(KEYWORDS)) {
        if (lowerMsg.includes(keyword)) {
            return {
                text: `It sounds like you might need to see a **${specialty}**. I can help you book an appointment.`,
                specialty: specialty,
                action: "recommend_doctor"
            };
        }
    }

    // 3. Fallback
    return {
        text: "I'm not sure I understood that. Could you describe your symptoms more clearly? Try words like 'fever', 'headache', 'skin rash', or 'pet dard'.",
        action: "general_advice"
    };
}
