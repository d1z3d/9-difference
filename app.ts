interface IA {
  a: number;
  b: string;
}

interface IB {
  a: number;
  c: boolean;
}

let a: IA = { a: 5, b: "" };
let b: IB = { a: 10, c: true };

interface IDifference {
  b: string;
}

let v0: IDifference = difference(a, b);
console.log(v0);

function difference<T, U extends object>(obj1: T, obj2: U): Omit<T, keyof U> {
  const result: Partial<T> = {};

  for (const key in obj1) {
    if (!(key in obj2)) {
      result[key] = obj1[key];
    }
  }
  return result as Omit<T, keyof U>;
}
