import type { Review } from "@/types";
import { ux } from "@/lib/images";

// ---------------------------------------------------------------------------
// Reviews are inspired by real public Google feedback for The Grey House.
// Names of recent 5-star reviewers are real; the wording is lightly polished
// and paraphrased. Replace with verbatim Google review text before launch.
// ---------------------------------------------------------------------------

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Riya Rani",
    avatar: ux("1494790108377-be9c29b29330", 200),
    rating: 5,
    date: "1 month ago",
    text: "One of the best vegetarian dining experiences I've had in a long time. The ambience is warm, the food is fresh, and the service is genuinely thoughtful. The terrace at night is magical.",
    source: "Google",
  },
  {
    id: "r2",
    name: "Sakshi Gangwar",
    avatar: ux("1438761681033-6461ffad8d80", 200),
    rating: 5,
    date: "1 month ago",
    text: "Very good place in Rajendra Nagar. Loved the food quality and the staff were so friendly. Perfect for a relaxed evening with friends.",
    source: "Google",
  },
  {
    id: "r3",
    name: "Aman Verma",
    avatar: ux("1500648767791-00dcc994a43e", 200),
    rating: 4,
    date: "2 months ago",
    text: "Came for the cheese balls and stayed for the terrace view. The Paneer Angara is a must-try. Slightly busy on weekends, so reserve ahead.",
    source: "Google",
  },
  {
    id: "r4",
    name: "Neha Sharma",
    avatar: ux("1534528741775-53994a69daeb", 200),
    rating: 5,
    date: "3 weeks ago",
    text: "Celebrated my birthday here and the team went above and beyond with the decoration. Instagram-worthy corners everywhere. White sauce pasta was creamy perfection.",
    source: "Google",
  },
  {
    id: "r5",
    name: "Harsh Agarwal",
    avatar: ux("1506794778202-cad84cf45f1d", 200),
    rating: 4,
    date: "1 month ago",
    text: "Great late-night cafe. Cold coffee and tandoori momos hit different at 11 PM under the lights. Affordable for the quality you get.",
    source: "Google",
  },
  {
    id: "r6",
    name: "Ishita Gupta",
    avatar: ux("1531123897727-8f129e1688ce", 200),
    rating: 5,
    date: "2 weeks ago",
    text: "The lounge vibe is unmatched in Bareilly. Soft lighting, good music, lovely couple seating. Our new go-to for date nights.",
    source: "Google",
  },
];
