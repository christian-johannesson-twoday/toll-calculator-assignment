## Approach

I implemented the solution in TypeScript using a small domain-driven structure.

The solution separates the domain model (vehicles), utility logic (date rules) and the toll calculation service.

The core algorithm processes timestamps chronologically and applies the 60-minute rule by tracking the highest fee within each interval.

A daily cap of 60 SEK is applied after calculating the accumulated fees.

## Features

- Toll fee calculation based on time of day
- 60-minute rule (only highest fee within an hour)
- Daily cap of 60 SEK
- Toll-free vehicles
- Toll-free weekends and holidays
- Unit tests for core business rules

## Running

Install dependencies:

- npm install

Run test:

- npm run test
