// Weekend dates are excluded from taxation.
export function isWeekend(date: Date): boolean {
	const day = date.getDay();
	return day === 0 || day === 6;
}

// Fixed toll-free public holidays represented as MM-DD for year-independent matching.
export function isHoliday(date: Date): boolean {
	const holidays = [
		"01-01", // New Year's Day
		"05-01", // Labour Day
		"06-06", // Swedens National Day
		"12-25", // Christmas
		"12-26", // Boxing Day
	];

	const formatted = `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

	return holidays.includes(formatted);
}
