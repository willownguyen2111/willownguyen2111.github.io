# SQL joins reference

Before writing a join, I ask what one row should represent in the result. A customer with two loans can appear twice when I join customers to loans.

| Join | Rows returned |
| --- | --- |
| `INNER JOIN` | One row per matching pair. |
| `LEFT JOIN` | Matching pairs and unmatched left rows, with `NULL` in the right columns. |
| `RIGHT JOIN` | Matching pairs and unmatched right rows, with `NULL` in the left columns. |
| `FULL OUTER JOIN` | Matching pairs and unmatched rows from both sides, with `NULL` in the columns from the missing side. |
| `CROSS JOIN` | Every possible pair of rows. |

This fictional example keeps every customer, including the one without a loan.

```sql
WITH customers(customer_id) AS (
    VALUES (1), (2), (3)
), loans(loan_id, customer_id) AS (
    VALUES (101, 1), (102, 1), (103, 2)
)
SELECT c.customer_id, l.loan_id
FROM customers AS c
LEFT JOIN loans AS l ON c.customer_id = l.customer_id
ORDER BY c.customer_id, l.loan_id;
```

Customer `1` has two rows, customer `2` has one, and customer `3` has one with a `NULL` loan ID.

!!! warning "Watch where you filter"

    To keep customers with no qualifying loan, put loan-side conditions in `ON`. A `WHERE` condition such as `l.loan_id > 101` drops the unmatched customer. [PostgreSQL documentation on joined tables](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)

??? example "Try it"

    **TODO** Try filtering the same example with `ON` and `WHERE` and write down which customer IDs remain.
