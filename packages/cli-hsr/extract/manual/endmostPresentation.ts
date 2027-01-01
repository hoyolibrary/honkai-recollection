import type { EndmostNode } from "../mission/endmost";

// 专用页面未提供 ChronicleSubGraph。以下是按游戏画面整理的开拓线、支线留白和阅读对照。
// 0 代表空列。对照分组是人工编辑信息，不等价于接取条件或后继。
export function penaconyPresentation(nodes: EndmostNode[], sequence: number[], convergence: number) {
  // 表内连续条目按视角排列。只指定各段起点和对齐列，结构变化时放弃专用布局。
  const idsInOrder = nodes.map(n => n.id);
  const starts = [1030101, 10303031, 10301021, 10338031].map(id => idsInOrder.indexOf(id));
  if (starts.some((start, i) => start < 0 || (i > 0 && start <= starts[i - 1]))) return;
  const [trail, aventurine, acheron, sparkle] = starts.map((start, i) => idsInOrder.slice(start, starts[i + 1]));
  const hidden = new Set(nodes.filter(n => n.hideSubMissionId).map(n => n.id));
  const opening = trail.filter(id => !hidden.has(id));
  if (opening.length !== 8 || aventurine.length !== 3 || acheron.length !== 5 || sparkle.length !== 3) return;
  const align = (members: number[], columns: number[]) => {
    const row = Array<number>(columns[columns.length - 1] + 1).fill(0);
    columns.forEach((col, i) => { row[col] = members[i]; });
    return row;
  };
  const farewell = 1034101;
  const split = sequence.indexOf(convergence);
  if (split !== 6 || sequence.length !== 9) return;
  const comparisons = [
    { target: convergence, ids: [1033101, 1033102] },
    { target: sequence[split + 1], ids: [10341011] },
  ];
  const folded = comparisons.flatMap(c => c.ids);
  if (hidden.size !== folded.length || folded.some(id => !hidden.has(id))) return;
  const ending = sequence.slice(0, split);
  ending.splice(4, 0, 0);
  ending.splice(6, 0, 0);
  const finale = [convergence, farewell, ...sequence.slice(split + 1)];
  const merged = [
    align(acheron, [0, 1, 2, 3, 6]),
    align(aventurine, [0, 3, 4]),
    opening, ending,
    align(sparkle, [1, 4, 6]),
    [...opening.map(() => 0), ...finale],
  ];
  const expanded = [
    align(acheron, [0, 1, 2, 3, 8]),
    align([...aventurine, ...comparisons[1].ids], [0, 3, 4, 10]),
    [...opening, ...comparisons[0].ids, farewell],
    sequence,
    align(sparkle, [1, 4, 6]),
  ];
  const ids = new Set(nodes.map(n => n.id));
  for (const list of [expanded.flat(), [...merged.flat(), ...folded]]) {
    const cards = list.filter(Boolean);
    if (cards.length !== ids.size || new Set(cards).size !== ids.size || cards.some(id => !ids.has(id))) return;
  }
  function layout(rows: number[][]) {
    const [upper, middle, trailblaze, endmost, lower, shared] = rows;
    return {
      rows: [
        { role: "trailblazeBranch", ids: upper },
        { role: "trailblazeBranch", ids: middle, restartIds: shared ? [] : comparisons[1].ids },
        { role: "trailblaze", ids: trailblaze },
        { role: "endmost", ids: endmost },
        { role: "endmostBranch", ids: lower },
        ...(shared ? [{ role: "shared", ids: shared }] : []),
      ],
      readingOrder: [...endmost, ...(shared ?? [])].filter(Boolean),
    };
  }
  return { start: opening[0], convergence, comparisons, merged: layout(merged), expanded: layout(expanded) };
}
