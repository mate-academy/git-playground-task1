"""A simple calculator: import the functions, or run this file to use it."""


def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b


OPERATIONS = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
}


def calculate(a, operator, b):
    """Apply operator (+, -, *, /) to the numbers a and b."""
    if operator not in OPERATIONS:
        raise ValueError(f"Unknown operator: {operator}")
    return OPERATIONS[operator](a, b)


def main():
    print("Enter a calculation such as 2 + 3, or q to quit.")
    while True:
        try:
            text = input("> ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break

        if text.lower() == "q":
            break

        parts = text.split()
        if len(parts) != 3:
            print("Please use the form: number operator number")
            continue

        a, operator, b = parts
        try:
            print(calculate(float(a), operator, float(b)))
        except ValueError as error:
            print(f"Error: {error}")


if __name__ == "__main__":
    main()
