export type Bi = { en: string; mr: string };
/** Create a bilingual value: bi("English", "मराठी") */
export const bi = (en: string, mr: string): Bi => ({ en, mr });
