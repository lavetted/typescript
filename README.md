# Typescript

## Setting up and Running TS

1.  make sure you have typescript installed `npm i -g typescript`
2.  Inside of your project directory/folder create a package file (meta data).
    - `npx tsc --init`

## To Compile Then Run

- `npx tsc` - to (re)compile. (Must be done before running JS with new code)
- run JS file it created

## Typescript basics:

- `interface` - keyword that allows the dev to create a customer shaped(schema) objected. Custom type
  - use question marks in interfaces to create optional properties
- `Tuples` - ordered, finite arrays that specify datatype for each index
- `Aliases` - allow us to create custom types of all types of variables (similar to interface)

![interface](ss/interface.png)
![aliases](ss/aliases.png)