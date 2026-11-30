import type { Puzzle } from "../core/mod.ts";

export function StatusBar({ puzzle }: { puzzle: Puzzle }) {
  const filledGoals =
    puzzle.layout.goals.filter((goal) =>
      puzzle.crates.some((crate) => crate.x === goal.x && crate.y === goal.y)
    ).length;

  return (
    <dl className="status">
      <dt>Level</dt>
      <dd>{puzzle.layout.name}</dd>
      <dt>Moves</dt>
      <dd>{puzzle.moves}</dd>
      <dt>Goals filled</dt>
      <dd>{filledGoals} of {puzzle.layout.goals.length}</dd>
    </dl>
  );
}
