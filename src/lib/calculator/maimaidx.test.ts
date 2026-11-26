import { MaimaiDXRate } from "rg-stats";
import { describe, expect, it } from "vitest";
import { calculateRatingSteps } from "./maimaidx";

describe("calculateRatingSteps", () => {
    it.each([
        1, 5.5, 10, 12.7, 13.9, 14.4, 15,
    ])("matches rg-stats at internal level %d", (level) => {
        const steps = calculateRatingSteps(level, false, "dx");
        expect(steps[0].rating).toBe(MaimaiDXRate.calculate(100.5, level));
        for (let i = 0; i < steps.length; i++) {
            const { achievement, rating } = steps[i];
            expect(MaimaiDXRate.calculate(achievement, level)).toBe(rating);
            if (achievement > 0) {
                const below = Math.round(achievement * 10000 - 1) / 10000;
                expect(MaimaiDXRate.calculate(below, level)).toBeLessThan(
                    rating,
                );
            }
            if (i > 0) {
                expect(rating).toBeLessThan(steps[i - 1].rating);
            }
        }
    });

    it("adds the AP bonus on CiRCLE", () => {
        const plain = calculateRatingSteps(14.4, false, "circle");
        const ap = calculateRatingSteps(14.4, true, "circle");
        expect(ap.map((s) => s.rating)).toEqual(plain.map((s) => s.rating + 1));
    });
});
