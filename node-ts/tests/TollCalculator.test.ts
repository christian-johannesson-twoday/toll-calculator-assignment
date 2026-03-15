import { describe, it, expect } from "vitest";
import { TollCalculator } from "../src/services/TollCalculator";
import { VehicleType } from "../src/domain/Vehicle";

const calculator = new TollCalculator();

describe("TollCalculator", () => {
	it("should return 0 for toll-free vehicle", () => {
		const vehicle = { type: VehicleType.Motorbike };

		const fee = calculator.calculateTotalFee(vehicle, [
			new Date("2024-03-10T06:10:00"),
		]);

		expect(fee).toBe(0);
	});

	it("should apply highest fee within 60 minutes", () => {
		const vehicle = { type: VehicleType.Car };

		const fee = calculator.calculateTotalFee(vehicle, [
			new Date("2024-03-11T06:10:00"),
			new Date("2024-03-11T06:40:00"),
			new Date("2024-03-11T07:05:00"),
		]);

		expect(fee).toBe(18);
	});

	it("should cap fee at 60 per day", () => {
		const vehicle = { type: VehicleType.Car };

		const timestamps = [
			new Date("2024-03-11T07:00:00"),
			new Date("2024-03-11T08:10:00"),
			new Date("2024-03-11T15:30:00"),
			new Date("2024-03-11T16:45:00"),
			new Date("2024-03-11T17:50:00"),
		];

		const fee = calculator.calculateTotalFee(vehicle, timestamps);

		expect(fee).toBe(60);
	});

	it("should return 0 on weekends", () => {
		const vehicle = { type: VehicleType.Car };

		const fee = calculator.calculateTotalFee(vehicle, [
			new Date("2024-03-09T07:00:00"), // Saturday
		]);

		expect(fee).toBe(0);
	});

	it("should return 0 on holidays", () => {
		const vehicle = { type: VehicleType.Car };

		const fee = calculator.calculateTotalFee(vehicle, [
			new Date("2024-01-01T07:00:00"), // New Year's Day
		]);

		expect(fee).toBe(0);
	});
});
