import { add, subtract } from "../utils/calculator.js";

// Group related test cases
describe("Calculator testing", () => {

    // Test addition
    test("should add two numbers", () => {
        expect(add(0, 0)).toBe(0);
    });

    // Test subtraction
    test("should subtract two numbers", () => {
        expect(subtract(20, 10)).toBe(10);
    });

    // Test negative numbers
    test("should add negative numbers", () => {
        expect(add(-10, -20)).toBe(-30);
    });

    // Test zero
    test("should add zero", () => {
        expect(add(10, 0)).toBe(10);
    });

    // Test decimal numbers
    test("should subtract decimal numbers", () => {
        expect(subtract(10.5, 5.5)).toBe(5);
    });

});
