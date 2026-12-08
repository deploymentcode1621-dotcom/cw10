/**
 * Medical review ("Medically reviewed by Dr. …, on …").
 *
 * The line is shown on a service page / health guide, and added to its schema (reviewedBy, lastReviewed),
 * ONLY when an entry below has a real review date. Never fill a date in advance: add it on the day
 * the doctor has actually read and approved the page.
 *
 * TODO(hospital): after the doctor's review, fill in e.g.
 *   "stroke-care": { doctorId: "dr-sudhir", date: "2027-01-15" },
 * Keys are service slugs (services/…) and guide slugs prefixed with "guide:" (health-guide/…).
 */
export interface Review {
  doctorId: string; // id from src/data/doctors.ts
  date: string; // YYYY-MM-DD
}

export const reviews: Record<string, Review> = {
  // "stroke-care": { doctorId: "dr-sudhir", date: "YYYY-MM-DD" },
  // "guide:stroke": { doctorId: "dr-sudhir", date: "YYYY-MM-DD" },
};

export const getReview = (key: string): Review | undefined => reviews[key];
