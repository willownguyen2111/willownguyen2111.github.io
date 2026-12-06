# Python

I’m starting with small functions I can check against examples. This one counts how many entries are marked as paid in a made-up list of loan statuses.

```python
def count_paid(statuses: list[str]) -> int:
    return sum(1 for status in statuses if status == "paid")


print(count_paid(["paid", "open", "paid"]))  # 2
```

??? example "Try it"

    **TODO** Try an empty list and a list with no paid entries. Write down the expected count before running each one.
