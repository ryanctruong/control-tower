def print_table(title, columns, rows):
    headers = [column.replace("_", " ").title() for column in columns]
    values = [["—" if value is None else str(value) for value in row] for row in rows]
    widths = [
        max(len(header), *(len(row[index]) for row in values))
        if values else len(header)
        for index, header in enumerate(headers)
    ]
    border = "+-" + "-+-".join("-" * width for width in widths) + "-+"

    def print_row(row):
        print("| " + " | ".join(value.ljust(width) for value, width in zip(row, widths)) + " |")

    print(f"\n{title}")
    print(border)
    print_row(headers)
    print(border)
    for row in values:
        print_row(row)
    print(border)
