/* Line drawings behind the pages. Static markup, drawn on a 100 x 100 canvas. */
export const dentalArt = {
  tooth: "<path d='M30 12C17 12 10 22 10 35c0 12 6 18 8 31 2 12 5 24 12 24 8 0 6-26 20-26s12 26 20 26c7 0 10-12 12-24 2-13 8-19 8-31 0-13-7-23-20-23-8 0-12 5-20 5s-12-5-20-5z' pathLength='1'/><path d='M23 33c1-7 6-11 12-11' pathLength='1'/>",
  implant: "<path d='M28 30c-4-16 6-22 13-20 4 1 6 3 9 3s5-2 9-3c7-2 17 4 13 20z' pathLength='1'/><path d='M40 30v8h20v-8' pathLength='1'/><path d='M36 38h28l-5 8H41z' pathLength='1'/><path d='M41 46l4 40c2 6 8 6 10 0l4-40' pathLength='1'/><path d='M40 54l20 5M42 65l17 5M43 76l14 4' pathLength='1'/>",
  mirror: "<path d='M66 10a21 21 0 1 1 0 42a21 21 0 1 1 0-42z' pathLength='1'/><path d='M66 17a14 14 0 0 1 14 14' pathLength='1'/><path d='M51 46 39 58' pathLength='1'/><path d='M39 58 11 89' pathLength='1'/>",
  brush: "<path d='M6 60h56c9 0 11-8 20-8h12v14H82c-9 0-11 8-20 8H6z' pathLength='1'/><path d='M10 60V40h8v20M22 60V40h8v20M34 60V40h8v20' pathLength='1'/><path d='M12 30c8-10 22-10 30 0' pathLength='1'/>",
  aligner: "<path d='M10 24c0 40 18 58 40 58s40-18 40-58' pathLength='1'/><path d='M24 24c0 28 11 42 26 42s26-14 26-42' pathLength='1'/><path d='M10 24h14M76 24h14' pathLength='1'/><path d='M26 54l-10 8M37 64l-6 12M50 66v16M63 64l6 12M74 54l10 8' pathLength='1'/>",
  smile: "<path d='M6 36c20 42 68 42 88 0' pathLength='1'/><path d='M6 36c26 14 62 14 88 0' pathLength='1'/><path d='M28 44v20M50 47v21M72 44v20' pathLength='1'/>",
  spark: "<path d='M50 6c4 27 17 40 44 44-27 4-40 17-44 44-4-27-17-40-44-44 27-4 40-17 44-44z' pathLength='1'/>",
};

export type DentalArt = keyof typeof dentalArt;
