# OOP overview

Object-oriented programming groups state and behavior into objects. A class defines the behavior its instances share, and each instance can have its own state. [Python tutorial on classes](https://docs.python.org/3/tutorial/classes.html)

- **Abstraction** gives callers a small interface to work with.
- **Encapsulation** keeps state and the methods that work on it together.
- **Inheritance** lets a subclass build on or override behavior from a base class.
- **Polymorphism** lets different kinds of objects respond to the same operation in their own way.

Here the caller records each row through a method, and the batch run keeps the count on the instance.

```python
class BatchRun:
    def __init__(self) -> None:
        self._rows_processed = 0

    def record_row(self) -> None:
        self._rows_processed += 1

    def row_count(self) -> int:
        return self._rows_processed


run = BatchRun()
run.record_row()
print(run.row_count())  # 1
```

??? example "Try it"

    **TODO** Try the same example as a function and note what changes when there’s no state to carry between calls.
