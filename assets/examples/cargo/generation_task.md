# Cargo Fleet & Driver Management Dashboard

## User Context
A logistics fleet manager at a cargo delivery company who needs to monitor driver performance, vehicle utilization, and trip details to optimize operations, manage driver assignments, and maintain fleet health

## Task
Create a multi-view logistics management dashboard with two main sections: (1) a Drivers Overview showing individual driver profile cards with their employment details (hire date, years of experience, work position) and their most recent trips including goods information and trip pay, and (2) a Vehicles Breakdown view that allows users to browse the fleet inventory, view detailed vehicle specifications (load capacity, max speed, type, maintenance and purchase dates), see route history for each vehicle, and compare vehicles against each other on metrics like total deliveries. The dashboard should join driver, trip, and vehicle data to provide a comprehensive operational picture

## Analytical Goals
- View each driver's profile including employment type (fulltime vs contract), experience level, hire date, and their recent trip history with goods type, vehicle used, and earnings per trip
- Browse the vehicle fleet and inspect individual vehicle specifications including load capacity, maximum speed, vehicle type, license plate, insurance, and maintenance status
- Review route history for each vehicle showing trip details such as date, goods type, origin city/state, and destination city/state
- Compare vehicles against each other by metrics such as total number of deliveries, with ability to filter by vehicle type (truck vs van)
- Identify which drivers handle which types of goods and their associated trip pay ranges
- Assess fleet utilization by seeing how trips are distributed across vehicles over time (by month)

## Interaction Expectation
Users should be able to click on a vehicle from a fleet list to update the detail panel showing that vehicle's specifications and route history. A month selector should filter trip data for the selected vehicle. A vehicle comparison section should allow toggling between all vehicles, trucks only, or vans only, and selecting different comparison metrics (e.g., total deliveries). Driver cards should support an expand action to reveal more detailed trip information for each driver.

## Data Access
Fetch the CSV data from the listed localhost endpoints at runtime. Do not embed the full dataset in the HTML. Field example values are valid examples to help build filters and interactions; they are not exhaustive and must not be hard-coded as metric results. Compute all displayed metrics from the loaded CSV data.

### federated_11m9wp512indiw16625t10__Extract__Drivers_5567275D95244497B00CF6192A3E4E32.csv
- Endpoint: `/data/federated_11m9wp512indiw16625t10__Extract__Drivers_5567275D95244497B00CF6192A3E4E32.csv`
- Rows: 6
- Size: 900 bytes

| Field | Type | Non-null Rows | Example Values |
| --- | --- | --- | --- |
| `Driver ID` | `str` | 6 | — |
| `Driver Name` | `str` | 6 | — |
| `Driver Age` | `int64` | 6 | — |
| `Driver Sex` | `str` | 6 | — |
| `Years of Experience` | `int64` | 6 | — |
| `Work Position` | `str` | 6 | — |
| `License Number` | `str` | 6 | — |
| `Phone Number` | `str` | 6 | — |
| `Email` | `str` | 6 | — |
| `Date of Hire` | `str` | 6 | — |
| `Total Pay Earned` | `float64` | 6 | — |
| `Average Rating` | `float64` | 6 | — |

### federated_11m9wp512indiw16625t10__Extract__Trips_9EA91097D7514CEB9984549BDACE49FC.csv
- Endpoint: `/data/federated_11m9wp512indiw16625t10__Extract__Trips_9EA91097D7514CEB9984549BDACE49FC.csv`
- Rows: 800
- Size: 172401 bytes

| Field | Type | Non-null Rows | Example Values |
| --- | --- | --- | --- |
| `Trip ID` | `str` | 800 | — |
| `Vehicle ID` | `str` | 800 | — |
| `Driver ID` | `str` | 800 | — |
| `Distance Covered` | `int64` | 800 | — |
| `Goods Delivered` | `str` | 800 | — |
| `Goods Condition` | `str` | 800 | — |
| `Delivery From (City)` | `str` | 800 | — |
| `Delivery From (State)` | `str` | 800 | — |
| `Delivery To (City)` | `str` | 800 | — |
| `Delivery To (State)` | `str` | 800 | — |
| `Number of Miles Taken` | `float64` | 800 | — |
| `Date` | `str` | 800 | — |
| `Time to Deliver` | `float64` | 800 | — |
| `Load Size` | `float64` | 800 | — |
| `Driver Pay for Trip` | `float64` | 800 | — |
| `Driver Rating` | `float64` | 800 | — |
| `Fuel Used` | `float64` | 800 | — |
| `Toll Costs` | `float64` | 800 | — |
| `Weather Conditions` | `str` | 800 | — |
| `Goods Type` | `str` | 800 | — |

### federated_11m9wp512indiw16625t10__Extract__Vehicles_62F015C07BB24810B8FC16B539446A77.csv
- Endpoint: `/data/federated_11m9wp512indiw16625t10__Extract__Vehicles_62F015C07BB24810B8FC16B539446A77.csv`
- Rows: 10
- Size: 957 bytes

| Field | Type | Non-null Rows | Example Values |
| --- | --- | --- | --- |
| `Vehicle ID` | `str` | 10 | — |
| `Vehicle Name` | `str` | 10 | — |
| `Vehicle Type` | `str` | 10 | — |
| `Max Load Capacity (tons)` | `float64` | 10 | — |
| `Max Speed (mph)` | `int64` | 10 | — |
| `License Plate` | `str` | 10 | — |
| `Insurance Number` | `str` | 10 | — |
| `Purchase Date` | `str` | 10 | — |
| `Maintenance Date` | `str` | 10 | — |

## Implementation Constraints
- Return one complete HTML document.
- Use ECharts as the charting library.
- The dashboard must fit a 1440x900 landscape viewport without vertical scrolling.
- Multiple tabs or pages are allowed if they improve organization.
- Expose stable data-test-id attributes on every chart, tab, filter, button, and other interactive control.
- Prefer useful analytical coverage over pixel-level reproduction of any reference dashboard.