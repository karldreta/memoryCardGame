let pokedex = generateUniqueRandomIds();

function generateUniqueRandomIds() {
  const min = 1;
  const max = 1025;
  const total = 21;

  const fullRange = Array.from(
    { length: max - min + 1 },
    (_, i) => i + min
  );

  // console.log(fullRange);
  

  for (let i = fullRange.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fullRange[i], fullRange[j]] = [fullRange[j], fullRange[i]];
  }

  return fullRange.slice(0, total);
}

export default pokedex
