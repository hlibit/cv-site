export const moveByOuterLink = (link: string) => window.open(link)

const DELTA = 0.4
export const createRandomDelay = () => {
  return Number((Math.random() * (1 - DELTA) + DELTA).toFixed(1));
}

export const niceNumber = (num: number) => {
  return `0${num + 1}`;
}
