/**
 * ============================================================
 * KISS Principle — Keep It Simple, Stupid
 * ============================================================
 *
 * WHAT IT IS:
 *   KISS is a design principle that states: "Choose the simplest
 *   solution that correctly solves the problem." Simplicity is a
 *   feature, not a limitation.
 *
 * WHEN TO USE IT:
 *   - When writing new code: default to the simplest approach
 *     that meets the current requirements.
 *   - When reviewing code: ask "Can I remove this without
 *     breaking correctness?" If yes, remove it.
 *   - When refactoring: prefer explicit, readable code over
 *     clever or abstract code.
 *
 * COMMON VIOLATIONS IN TYPESCRIPT:
 *   - Unnecessary generics and type gymnastics
 *   - Premature abstraction (interfaces, classes, patterns
 *     for a single concrete case)
 *   - Clever one-liners that obscure intent
 *   - Over-engineering for hypothetical future needs
 * ============================================================
 */

// ──────────────────────────────────────────────
// EXAMPLE 1: Doubling a number
// ──────────────────────────────────────────────

// ❌ VIOLATES KISS
// Unnecessary generics, meaningless casts, and opaque logic
// make a trivial operation hard to read.

interface IStupidComplicated<A> {
  result: number | A;
}

function complicatedShit<T, A>(num: number | null): IStupidComplicated<A> {
  return {
    result: (num! * 2 as A) ?? (0 as T),
  } satisfies IStupidComplicated<T | A>;
}

// Problems:
//   1. Two type parameters <T, A> for a function that only doubles a number.
//   2. The non-null assertion (num!) hides a missing null-check.
//   3. The "as A" cast is meaningless — it constrains nothing.
//   4. A reader must trace through the type system to see that this
//      simply computes num * 2.

console.log(complicatedShit<number, number>(2)); // { result: 4 }

// ✅ KISS-COMPLIANT
// Explicit, readable, and immediately understandable.

function double(num: number): number {
  return num * 2;
}

console.log(double(2)); // 4

// Why this is better:
//   1. The type signature (number → number) is instantly clear.
//   2. No casts, assertions, or interface indirection.
//   3. Easy to test, debug, and explain to a teammate.

// ──────────────────────────────────────────────
// EXAMPLE 2: Filtering and transforming an array
// ──────────────────────────────────────────────

// ❌ VIOLATES KISS
// A reduce-based loop with manual index tracking and nested
// conditionals obscures a simple filter + map operation.

function getActiveUserNames(users: { name: string; active: boolean }[]): string[] {
  const names: string[] = [];

  for (let i = 0; i < users.length; i++) {
    if (users[i].active === true) {
      if (users[i].name.trim().length > 0) {
        names.push(users[i].name.trim().toUpperCase());
      }
    }
  }

  return names;
}

// Problems:
//   1. Manual index-based loop where a single .filter() suffices.
//   2. Redundant === true check (truthiness is enough).
//   3. Nested conditionals make the intent hard to scan.
//   4. No type-level signal about what the function actually does.

// ✅ KISS-COMPLIANT
// A single expression chain that reads like the intent itself.

function getActiveUserNames2(users: { name: string; active: boolean }[]): string[] {
  return users
    .filter((u) => u.active)
    .map((u) => u.name.trim().toUpperCase());
}

const users = [
  { name: "  Alice ", active: true },
  { name: "Bob", active: false },
  { name: "  Carol ", active: true },
  { name: "", active: true },
];

console.log(getActiveUserNames2(users)); // ["ALICE", "CAROL"]

// Why this is better:
//   1. The chain reads top-to-bottom: filter active users, then
//      transform their names. No loop variable, no index.
//   2. Each step does exactly one thing.
//   3. The return type is inferred — no manual array declaration needed.
//   4. Easier to extend (e.g., add .sort() or another .filter()).

