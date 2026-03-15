export enum VehicleType {
	Car = "Car",
	Motorbike = "Motorbike",
	Tractor = "Tractor",
	Emergency = "Emergency",
	Diplomat = "Diplomat",
	Foreign = "Foreign",
	Military = "Military",
}

export interface Vehicle {
	type: VehicleType;
}

// Vehicles in this set are excluded from taxation regardless of timestamp.
export const tollFreeVehicles = new Set([
	VehicleType.Motorbike,
	VehicleType.Tractor,
	VehicleType.Emergency,
	VehicleType.Diplomat,
	VehicleType.Foreign,
	VehicleType.Military,
]);
