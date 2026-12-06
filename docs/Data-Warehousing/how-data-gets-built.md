# How data gets built: a map

When I look at a dashboard, I want to know where its numbers came from and how they changed along the way. Here’s one possible path for a fictional lending dataset.

!!! tip "Key point"

    When a number looks off, I trace it backwards from the dashboard to the source. At each step I check ==what one row represents==.

## From source to report

<div class="notebook-diagram" markdown="1">

```mermaid
graph TD
  Source[Source systems] --> Ingestion[Ingestion]
  Ingestion --> Warehouse[Warehouse]
  Warehouse --> Marts[Data marts]
  Marts --> BI[BI and reporting]
```

</div>

1. **Source systems** record events such as a loan application or a payment.
2. **Ingestion** copies those records into an analytics environment. A pipeline might load a batch once a day or send changes as they happen.
3. **Warehouse** stores data for analysis. Transformations can standardize timestamps and turn records from different sources into tables that can be joined.
4. **Data marts** organize data for a particular subject or use case. A payments mart could have one row per day and loan type.
5. **BI and reporting** use those datasets to answer questions, such as how much was repaid each day.

!!! note "ETL and ELT"

    In ETL, transformation happens before loading into the target. In ELT, it happens after loading. The diagram follows one route through a mart, and a BI tool can also query warehouse tables directly. [BigQuery guide to loading and transforming data](https://docs.cloud.google.com/bigquery/docs/load-transform-export-intro)

## Example metric

For the daily repayment total `R`, let `n` be the number of payments assigned to the day and `p_i` the amount of payment `i`. The total is their sum.

$$
R = \sum_{i=1}^{n} p_i
$$

<div class="notebook-lab" markdown="1">

=== "Payment rows"

    | Day | Payment | Amount |
    | --- | --- | ---: |
    | Day 1 | 101 | 30 |
    | Day 1 | 102 | 25 |
    | Day 2 | 103 | 12 |

    Each row represents one payment in this fictional dataset.

=== "Daily totals"

    | Day | Repayment total |
    | --- | ---: |
    | Day 1 | 55 |
    | Day 2 | 12 |

    Each row represents one day. The two payments assigned to Day 1 add up to 55.

</div>

??? example "Try it"

    **TODO** Sketch the fictional payments mart and define what one row represents. Follow a late payment through a second pipeline run.
