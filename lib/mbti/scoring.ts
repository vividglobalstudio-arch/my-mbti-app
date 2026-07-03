import { Letter } from "./types";

const TIE_BREAK_WINNER: Record<string, Letter> = {
  E: "I",
  I: "I",
  S: "N",
  N: "N",
  T: "T",
  F: "T",
  J: "P",
  P: "P",
};

function resolvePair(countA: number, letterA: Letter, countB: number, letterB: Letter): Letter {
  if (countA > countB) return letterA;
  if (countB > countA) return letterB;
  return TIE_BREAK_WINNER[letterA];
}

export function calculateMbti(answers: Letter[]): string {
  const tally: Record<Letter, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const letter of answers) {
    tally[letter] += 1;
  }

  const ei = resolvePair(tally.E, "E", tally.I, "I");
  const sn = resolvePair(tally.S, "S", tally.N, "N");
  const tf = resolvePair(tally.T, "T", tally.F, "F");
  const jp = resolvePair(tally.J, "J", tally.P, "P");

  return `${ei}${sn}${tf}${jp}`;
}
