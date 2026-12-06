export const QUOTES: string[] = [
  "Small steps every day build unstoppable momentum.",
  "Discipline is choosing what you want most over what you want now.",
  "You don't have to be great to start, but you have to start to be great.",
  "Focus is the new IQ — protect it fiercely.",
  "The expert in anything was once a beginner.",
  "Study while others sleep; achieve while others wish.",
  "Progress, not perfection.",
  "One chapter at a time. One day at a time.",
  "Your future is created by what you do today.",
  "Consistency beats intensity.",
  "Deep work is a superpower in a distracted world.",
  "The pain of discipline is far less than the pain of regret.",
  "Show up, especially when it's hard.",
  "Every revision is a brick in your wall of knowledge.",
  "You are one focused session away from a better day.",
  "Don't count the hours — make the hours count.",
  "Learning is a marathon, not a sprint.",
  "Start where you are. Use what you have. Do what you can.",
  "Mastery is boring repetition done with love.",
  "Today's effort is tomorrow's advantage.",
  "The best time to study was yesterday. The next best is now.",
  "Quiet focus, loud results.",
  "You don't need more time, you need more attention.",
  "Compounding works on knowledge too.",
  "Finish what you start — that's how confidence is built.",
  "A little progress each day adds up to big results.",
  "Your only competition is who you were yesterday.",
  "Turn 'I have to' into 'I get to'.",
  "Rest is part of the work, not a break from it.",
  "Be so consistent that your habits become your identity.",
];

export function getDailyQuoteIndex(length: number): number {
  if (length <= 0) return 0;
  const now = new Date();
  const dayNumber = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
  );
  return ((dayNumber % length) + length) % length;
}