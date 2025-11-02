import { getNextReview, WordCard } from "./fsrsHelper";
import { Grade } from "ts-fsrs";

let wordCard: WordCard = {
    word: "apple",
    meaning: "a fruit",
    due: new Date(),
    stability: 0,
    difficulty: 0.3,
    elapsed_days: 0,
    scheduled_days: 0,
    learning_steps: 0,
    reps: 0,
    lapses: 0,
    state: 0,
    last_review: undefined
};

// User selects "Good"
wordCard = getNextReview(wordCard, 2);

console.log("Next review due at:", wordCard.due);
console.log("Word:", wordCard.word);
