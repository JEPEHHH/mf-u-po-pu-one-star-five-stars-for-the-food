# One Star, Five Stars for the Food

An alien tourist's one-star review of planet Earth that can't help but
compliment the food. The program writes exactly one sentence to
`/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`).

## Run

    node main.ts

Runs offline on Node 22, uses only built-in modules, no dependencies.
The sentence is validated to be 1-200 non-whitespace characters before
it is written.
