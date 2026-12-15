### What is TypeScript

- TypeScript is strongly typed JavaScript

## tsconfig.json
* This file tells tsc where to read and where to write

- `Target`, `Module`, and `Module Detection` is saying to our TypeScript compiler (tsc) make modern javascript that runs as a module
- `rootDir` will read .ts files from src 
- `outDir` will write .js files to our js
- `strict` turns on all the useful checks 

###  TypeScript Compiler (tsc)
** Never edit files in our `js/`** They get overwritten everytime you save `.ts` file/ . Always work in our `src/`
- `tsc --watch` runs our compiler
