import { mkdirSync, writeFileSync } from "node:fs";

// The raid: five student staples, one pan, breakfast before the lecture starts.
const entry = `Sunrise Stack: The 10-Minute Protein Bomb
Ingredients (1 serving): 2 eggs, 150g Greek yogurt, 40g oats, 1 slice bread, 1 handful frozen spinach, 1 tbsp grated cheese, salt, pepper, chili flakes.
1. Toast the bread; microwave the oats with 80ml water for 90 seconds.
2. Scramble the eggs in a hot oiled pan for 2 minutes, then wilt in the spinach.
3. Plate the eggs on the toast, add the yogurt and oats on the side, top with cheese and chili.
Protein: about 32g per serving. Cost: under $1.50. Wash-up: one pan, one bowl.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
