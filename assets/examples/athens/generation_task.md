# Athens Airbnb Analytic Dashboard

## User Context
A short-term rental market analyst or property investor evaluating the Athens Airbnb market to understand pricing patterns, listing distribution, availability, and guest satisfaction across different neighbourhoods and districts

## Task
Create an interactive analytic dashboard for Athens Airbnb listings that provides a comprehensive market overview with key performance indicators (total listings, review rate, average price, average bedrooms, average beds, average review score), geographic distribution of listings on a map by post code area, top suburbs by listing count, average price comparison across suburbs broken down by district, room type composition, availability rates by room type, growth trends based on first review dates over time, and instant bookability breakdown. The dashboard should allow filtering by district to drill down into specific areas of Athens

## Analytical Goals
- What are the overall market metrics for Athens Airbnb listings (count, average price, review scores, typical property size)?
- Which suburbs have the highest concentration of listings and how does pricing vary across suburbs and districts?
- How are listings geographically distributed across postal code areas in Athens?
- What is the breakdown of room types (entire home, private room, hotel room, shared room) and how does availability differ by room type?
- How has the Athens Airbnb market grown over time based on when listings first received reviews?
- What proportion of listings are instant bookable versus not?
- How do market characteristics differ across Athens districts (1st through 6th district)?

## Interaction Expectation
Users should be able to filter the entire dashboard by district to focus analysis on specific areas of Athens. Selecting a suburb, neighbourhood, or map region should cross-filter other visualizations to reveal how pricing, room type mix, and review scores relate to specific locations. Clicking on room type segments should filter to show only listings of that type across all other views.

## Data Access
Fetch the CSV data from the listed localhost endpoints at runtime. Do not embed the full dataset in the HTML. Field example values are valid examples to help build filters and interactions; they are not exhaustive and must not be hard-coded as metric results. Compute all displayed metrics from the loaded CSV data.

### TEMP_1nlej130djmh7r1bcpu590rseldl__Extract__listings!extra_9760FC96A7F6434BB6929850BB616090.csv
- Endpoint: `/data/TEMP_1nlej130djmh7r1bcpu590rseldl__Extract__listings!extra_9760FC96A7F6434BB6929850BB616090.csv`
- Rows: 11056
- Size: 3117722 bytes

| Field | Type | Non-null Rows | Example Values |
| --- | --- | --- | --- |
| `id` | `int64` | 11056 | — |
| `last_scraped` | `str` | 11056 | — |
| `host_id` | `int64` | 11056 | — |
| `host_since` | `str` | 11056 | — |
| `host_location` | `str` | 8239 | — |
| `host_response_rate` | `str` | 9407 | — |
| `host_acceptance_rate` | `str` | 9981 | — |
| `host_is_superhost` | `str` | 11056 | — |
| `host_neighbourhood` | `str` | 6770 | — |
| `host_listings_count` | `int64` | 11056 | — |
| `host_total_listings_count` | `int64` | 11056 | — |
| `neighbourhood_cleansed` | `str` | 11056 | — |
| `latitude` | `str` | 11056 | — |
| `longitude` | `str` | 11056 | — |
| `property_type` | `str` | 11056 | — |
| `room_type` | `str` | 11056 | — |
| `accommodates` | `int64` | 11056 | — |
| `bathrooms` | `float64` | 11050 | — |
| `bathrooms_text` | `str` | 11050 | — |
| `bedrooms` | `float64` | 10200 | — |
| `beds` | `float64` | 10947 | — |
| `minimum_nights` | `int64` | 11056 | — |
| `has_availability` | `str` | 11056 | — |
| `availability_30` | `int64` | 11056 | — |
| `availability_60` | `int64` | 11056 | — |
| `availability_90` | `int64` | 11056 | — |
| `availability_365` | `int64` | 11056 | — |
| `calendar_last_scraped` | `str` | 11056 | — |
| `number_of_reviews` | `int64` | 11056 | — |
| `number_of_reviews_ltm` | `int64` | 11056 | — |
| `number_of_reviews_l30d` | `int64` | 11056 | — |
| `first_review` | `str` | 9285 | — |
| `last_review` | `str` | 9285 | — |
| `review_scores_rating` | `float64` | 9285 | — |
| `review_scores_accuracy` | `float64` | 9266 | — |
| `review_scores_cleanliness` | `float64` | 9266 | — |
| `review_scores_checkin` | `float64` | 9266 | — |
| `review_scores_communication` | `float64` | 9265 | — |
| `review_scores_location` | `float64` | 9266 | — |
| `review_scores_value` | `float64` | 9265 | — |
| `license` | `str` | 10237 | — |
| `instant_bookable` | `str` | 11056 | — |
| `reviews_per_month` | `float64` | 9285 | — |

### TEMP_1nlej130djmh7r1bcpu590rseldl__Extract__listings_0847A80FA1AA4CF3A60BE8DB6987A02E.csv
- Endpoint: `/data/TEMP_1nlej130djmh7r1bcpu590rseldl__Extract__listings_0847A80FA1AA4CF3A60BE8DB6987A02E.csv`
- Rows: 11014
- Size: 2710134 bytes

| Field | Type | Non-null Rows | Example Values |
| --- | --- | --- | --- |
| `order_num` | `int64` | 11014 | — |
| `id` | `str` | 11014 | — |
| `name` | `str` | 11012 | — |
| `host_id` | `int64` | 11014 | — |
| `host_name` | `str` | 11014 | — |
| `neighbourhood` | `str` | 11014 | — |
| `latitude` | `str` | 11014 | — |
| `longitude` | `str` | 11014 | — |
| `postcode` | `str` | 10939 | — |
| `postcode_num` | `float64` | 10948 | — |
| `district` | `str` | 11014 | — |
| `suburb` | `str` | 11014 | — |
| `City` | `str` | 11014 | — |
| `Country` | `str` | 11014 | — |
| `room_type` | `str` | 11014 | — |
| `price` | `int64` | 11014 | — |
| `min_nights` | `int64` | 11014 | — |
| `num_of_reviews` | `int64` | 11014 | — |
| `last_review` | `str` | 9246 | — |
| `reviews_per_month` | `float64` | 9246 | — |
| `calculated_host_listings_count` | `int64` | 11014 | — |
| `availability_365` | `int64` | 11014 | — |
| `number_of_reviews_ltm` | `int64` | 11014 | — |
| `license` | `str` | 10197 | — |

## Implementation Constraints
- Return one complete HTML document.
- Use ECharts as the charting library.
- The dashboard must fit a 1440x900 landscape viewport without vertical scrolling.
- Multiple tabs or pages are allowed if they improve organization.
- Expose stable data-test-id attributes on every chart, tab, filter, button, and other interactive control.
- Prefer useful analytical coverage over pixel-level reproduction of any reference dashboard.