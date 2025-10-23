// Your tests here
import { isPalindrome } from "../utils";

describe("isPalindrome", () => {
  it("returns true for a palindrome word", () => {
    const word = "racecar";
    const result = isPalindrome(word);
    expect(result).toBe(true);
  });

  it("returns false for a non-palindrome word", () => {
    const word = "car";
    const result = isPalindrome(word);
    expect(result).toBe(false);
  });

  it("returns true for a palindrome with mixed case", () => {
    const word = "RaceCar";
    const result = isPalindrome(word);
    expect(result).toBe(true);
  });

  it("returns false for an empty string", () => {
    const word = "";
    const result = isPalindrome(word);
    expect(result).toBe(false);
  });

  it("throws an error if input has non-alphabetic characters", () => {
    const word = "race car";
    expect(() => isPalindrome(word)).toThrow();
  });

  it("throws an error if input is not a string", () => {
    const word = 123;
    expect(() => isPalindrome(word)).toThrow();
  });
});