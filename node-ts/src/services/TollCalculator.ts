import { Vehicle, tollFreeVehicles } from "../domain/Vehicle";
import { isWeekend, isHoliday } from "../utils/DateUtils";

const MAX_DAILY_FEE = 60;
const ONE_HOUR_IN_MS = 60 * 60 * 1000;

export class TollCalculator {
	// Calculates the total fee for one day by applying interval, exemption, and daily-cap rules.
	public calculateTotalFee(vehicle: Vehicle, dates: Date[]): number {
		// Guard against empty input
		if (!dates || dates.length === 0) {
			return 0;
		}

		if (this.isTollFreeVehicle(vehicle)) {
			return 0;
		}

		// Avoid mutating the caller's array
		const sortedDates = [...dates].sort(
			(a, b) => a.getTime() - b.getTime(),
		);

		let totalFee = 0;
		let intervalStart = sortedDates[0];
		let maxFeeInInterval = this.getTollFee(intervalStart);

		for (let i = 1; i < sortedDates.length; i++) {
			const currentDate = sortedDates[i];
			const fee = this.getTollFee(currentDate);

			const diff = currentDate.getTime() - intervalStart.getTime();

			// Within the same 60-minute interval, only the highest single fee is charged.
			if (diff <= ONE_HOUR_IN_MS) {
				if (fee > maxFeeInInterval) {
					maxFeeInInterval = fee;
				}
			} else {
				totalFee += maxFeeInInterval;

				intervalStart = currentDate;
				maxFeeInInterval = fee;
			}
		}

		totalFee += maxFeeInInterval;

		// Daily total cannot exceed the legal maximum.
		return Math.min(totalFee, MAX_DAILY_FEE);
	}

	private isTollFreeVehicle(vehicle: Vehicle): boolean {
		return tollFreeVehicles.has(vehicle.type);
	}

	// Maps a timestamp to the tariff table. Weekends and holidays are always toll-free.
	public getTollFee(date: Date): number {
		if (isWeekend(date) || isHoliday(date)) {
			return 0;
		}

		const hour = date.getHours();
		const minute = date.getMinutes();
		const time = hour * 60 + minute;

		// Tariff table based on the specification.
		// In a production system this could be externalized to a configurable data structure
		// to make pricing rules easier to modify without changing code.
		if (time < 360) return 0;
		if (time <= 389) return 8;
		if (time <= 419) return 13;
		if (time <= 479) return 18;
		if (time <= 509) return 13;
		if (time <= 899) return 8;
		if (time <= 929) return 13;
		if (time <= 1019) return 18;
		if (time <= 1079) return 13;
		if (time <= 1109) return 8;

		return 0;
	}
}
