# Analytics Review — Illustrative Sample

**Data limitation:** No actual analytics report or event export was provided. The numbers below are fictional sample data used only to demonstrate the requested analysis. Do not describe them as actual product measurements.

## Example funnel (sample cohort of 1,000)

| Journey stage | Users reaching stage | Drop from previous stage |
|---|---:|---:|
| Open app / welcome | 1,000 | — |
| Choose budgeting goal | 820 | 18.0% |
| Enter monthly income | 650 | 20.7% |
| Set spending categories | 520 | 20.0% |
| View dashboard | 455 | 12.5% |

## Sample insight
The largest proportional drop in this example is between goal selection and income entry (20.7%). This suggests testing whether the income field is clear, whether its purpose is explained, and whether users understand the monthly amount requested.

## Events to track with real analytics
`welcome_viewed`, `goal_selected`, `income_form_started`, `income_submitted`, `category_setup_started`, `category_setup_completed`, `dashboard_viewed`, `expense_add_started`, `expense_add_completed`.

Compare event counts, unique users, device type, and time between steps. Avoid collecting unnecessary personal financial information.
