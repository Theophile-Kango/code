# Grid problems: exercises with solutions

Dec 13, 2026 · @Theophile

## How to use this doc and the grid toolkit

15 grid exercises, from easy to hard, all in JavaScript. Every solution below was run against test cases. For each one: read the problem, try it for 15 to 20 minutes, then read the idea and the solution.

Almost every grid problem is built from the same four pieces. Learn these by heart and most of the work is done.

**1. The four directions** (add the 4 diagonals when the problem allows 8 moves):

```javascript
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // down, up, right, left
```

**2. The bounds check** (is this cell inside the grid?):

```javascript
const inside = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;
```

**3. Visited.** Either a separate matrix, or change the cell itself (turn `"1"` into `"0"`) if you're allowed to modify the input. Mark a cell when it **joins** the queue or stack, not when it leaves, or the same cell gets added many times.

```javascript
const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
```

Never write `Array(rows).fill(Array(cols).fill(false))`: every row would be the same array.

**4. The BFS template** (shortest number of steps):

```javascript
const queue = [[startR, startC, 0]]; // row, col, steps
seen[startR][startC] = true;
for (let i = 0; i < queue.length; i++) {   // index instead of shift(), which is O(n)
  const [r, c, steps] = queue[i];
  if (r === targetR && c === targetC) return steps;
  for (const [dr, dc] of DIRS) {
    const nr = r + dr, nc = c + dc;
    if (inside(nr, nc) && !seen[nr][nc] && grid[nr][nc] === 0) {
      seen[nr][nc] = true;
      queue.push([nr, nc, steps + 1]);
    }
  }
}
return -1;
```

For DFS, use the same loop with a **stack** (`push` and `pop`) instead of a queue. DFS is fine to count or fill areas; only BFS gives the shortest path.

**Complexity of almost every traversal:** O(rows × cols) time and space, because each cell is processed once.

## Warm-up: moving around a matrix

These two don't use BFS or DFS, but they train you to handle indexes, which every grid problem needs.

### Exercise 1: Spiral order (easy to medium)

**Problem.** Return all the values of a matrix in spiral order: along the top row, down the right side, back along the bottom, up the left side, and so on towards the middle.

**Example.** `[[1,2,3],[4,5,6],[7,8,9]]` gives `[1,2,3,6,9,8,7,4,5]`.

**Idea.** Keep four walls: `top`, `bottom`, `left`, `right`. Walk along one side, then move that wall inwards. Stop when the walls cross.

```javascript
function spiralOrder(matrix) {
  const result = [];
  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }
  return result;
}
```

**Why it works.** Each side is read once, then removed by moving its wall. The two `if` checks stop you from reading the same row or column twice when only one row or column is left (try `[[1],[2],[3]]`).

**Complexity.** O(rows × cols) time, O(1) extra space besides the result.

### Exercise 2: Rotate an image by 90° (medium)

**Problem.** Rotate an n × n matrix 90° clockwise, **in place** (without a second matrix).

**Example.** `[[1,2,3],[4,5,6],[7,8,9]]` becomes `[[7,4,1],[8,5,2],[9,6,3]]`.

**Idea.** A 90° clockwise rotation is two simple moves: **transpose** (swap rows and columns), then **reverse each row**.

```javascript
function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {        // j starts at i + 1: swap each pair once
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  for (const row of matrix) row.reverse();
  return matrix;
}
```

**Why it works.** After the transpose, the first row holds the old first column (1, 4, 7). Reversing it gives 7, 4, 1: exactly the first row of the rotated image.

**Trap.** If `j` starts at 0, every pair is swapped twice and the matrix comes back unchanged.

**Complexity.** O(n²) time, O(1) space. For a counter-clockwise rotation: transpose, then reverse the order of the rows.

## DFS and BFS basics: filling and counting areas

Here you don't need the shortest path, just to visit every connected cell. A stack (DFS) is the simplest; a queue works too.

### Exercise 3: Flood fill (easy)

**Problem.** An image is a grid of colours. Starting at `(sr, sc)`, repaint that pixel and every pixel connected to it (up, down, left, right) that has the same starting colour. This is the paint bucket in Paint.

**Example.** `image = [[1,1,1],[1,1,0],[1,0,1]]`, `sr = 1`, `sc = 1`, `color = 2` gives `[[2,2,2],[2,2,0],[2,0,1]]`. The bottom-right 1 isn't connected, so it stays.

```javascript
function floodFill(image, sr, sc, color) {
  const start = image[sr][sc];
  if (start === color) return image;           // nothing to do, and avoids an infinite loop
  const rows = image.length, cols = image[0].length;
  const stack = [[sr, sc]];
  image[sr][sc] = color;
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && image[nr][nc] === start) {
        image[nr][nc] = color;                   // repainting = marking as visited
        stack.push([nr, nc]);
      }
    }
  }
  return image;
}
```

**Why it works.** Repainting a cell also marks it as visited, because it no longer has the starting colour.

**Trap.** If the new colour equals the old one, without the early `return` the loop would never mark anything and run forever.

### Exercise 4: Number of islands (medium, the classic)

**Problem.** A grid of `"1"` (land) and `"0"` (water). Count the islands: groups of land connected up, down, left or right.

**Example.**

```
1 1 0 0 0
1 1 0 0 0
0 0 1 0 0
0 0 0 1 1
```

Answer: **3**.

**Idea.** Scan every cell. When you find land you haven't seen, that's a new island: count it, then "sink" the whole island (turn it into water) so you never count it again.

```javascript
function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1") continue;
      count++;                                   // new island found
      const stack = [[r, c]];
      grid[r][c] = "0";
      while (stack.length) {                     // sink the whole island
        const [cr, cc] = stack.pop();
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = cr + dr, nc = cc + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === "1") {
            grid[nr][nc] = "0";
            stack.push([nr, nc]);
          }
        }
      }
    }
  }
  return count;
}
```

**Why it works.** The outer loops find the first cell of each island. The inner DFS erases the rest of that island, so each island is counted exactly once.

**Traps.** The values are strings (`"1"`, not `1`). And ask the interviewer whether you may change the input; if not, use a `seen` matrix.

**Complexity.** O(rows × cols): each cell is visited at most twice (once by the scan, once by a DFS).

### Exercise 5: Max area of an island (medium)

**Problem.** Same grid, with numbers `1` and `0`. Return the size of the biggest island (its number of cells), or 0 if there is none.

**Example.** `[[0,0,1,0,0],[1,1,1,0,0],[0,0,0,1,1],[0,0,0,1,0]]` gives **4** (the island in the top left).

**Idea.** Exactly like exercise 4, but count the cells while you sink each island, and keep the maximum.

```javascript
function maxAreaOfIsland(grid) {
  const rows = grid.length, cols = grid[0].length;
  let best = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== 1) continue;
      let area = 0;
      const stack = [[r, c]];
      grid[r][c] = 0;
      while (stack.length) {
        const [cr, cc] = stack.pop();
        area++;                                  // one cell = +1
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = cr + dr, nc = cc + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
            grid[nr][nc] = 0;
            stack.push([nr, nc]);
          }
        }
      }
      best = Math.max(best, area);
    }
  }
  return best;
}
```

**Lesson.** Once you have the "scan, then sink" pattern, you can answer many variations: number of islands, biggest island, perimeter of an island, islands touching the border, and so on.

## Shortest paths with BFS

As soon as a problem says **minimum number of steps** and every move costs the same, think BFS. It explores cells in rings of distance 1, then 2, then 3, so the first time it reaches the target is the shortest path. This is exactly the ship and water challenge, with one twist.

### Exercise 6: Shortest path in a binary matrix, 8 directions (medium)

**Problem.** An n × n grid of `0` (free) and `1` (blocked). Go from the top-left to the bottom-right through free cells, moving in **8 directions** (diagonals included). Return the length of the shortest path, **counted in cells** (start and end included), or `-1`.

**Examples.** `[[0,1],[1,0]]` gives **2** (one diagonal move). `[[0,0,0],[1,1,0],[1,1,0]]` gives **4**. If the start is blocked, `-1`.

```javascript
function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  const queue = [[0, 0, 1]];            // row, col, cells on the path so far
  grid[0][0] = 1;                       // mark visited
  for (let i = 0; i < queue.length; i++) {
    const [r, c, len] = queue[i];
    if (r === n - 1 && c === n - 1) return len;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) {
        grid[nr][nc] = 1;
        queue.push([nr, nc, len + 1]);
      }
    }
  }
  return -1;
}
```

**What changes from the ship challenge.** Only two things: 8 directions instead of 4, and the count starts at **1** because the problem counts cells, not moves. Read carefully what to count: it's the most common mistake on this exercise.

**Why it works.** BFS handles the queue in order of distance, so the first time the target leaves the queue, no shorter path exists.

**Complexity.** O(n²) time and space.

## Multi-source BFS: starting from many cells at once

When something spreads from **several starting points at the same time** (rot, fire, water, distance to the nearest X), put **all** the starting cells in the queue before the loop. BFS then spreads from all of them together, ring by ring.

### Exercise 7: Rotting oranges (medium, very common)

**Problem.** `0` = empty, `1` = fresh orange, `2` = rotten orange. Every minute, each rotten orange rots its fresh neighbours (up, down, left, right). How many minutes until no fresh orange is left? Return `-1` if some can never rot.

**Examples.** `[[2,1,1],[1,1,0],[0,1,1]]` gives **4**. `[[2,1,1],[0,1,1],[1,0,1]]` gives **-1** (the bottom-left orange is cut off). `[[0,2]]` gives **0** (nothing to rot).

**Idea.** Put every rotten orange in the queue and count the fresh ones. Process the queue **one minute at a time**: everything rotted during a minute forms the next queue.

```javascript
function orangesRotting(grid) {
  const rows = grid.length, cols = grid[0].length;
  let queue = [];
  let fresh = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);     // all sources at once
      else if (grid[r][c] === 1) fresh++;
    }
  }
  let minutes = 0;
  while (queue.length && fresh > 0) {
    const next = [];                                // oranges rotted this minute
    for (const [r, c] of queue) {
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          next.push([nr, nc]);
        }
      }
    }
    queue = next;
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
```

**Why it works.** Each pass of the `while` loop is one minute, so the number of passes is the answer. Counting `fresh` lets you detect oranges that can never be reached.

**Traps.** The condition `fresh > 0` in the loop: without it, you'd count one extra minute at the end. And a grid with no fresh orange must return 0, not -1.

### Exercise 8: Distance to the nearest 0 (medium)

**Problem.** For a grid of `0` and `1`, return a grid where each cell holds its distance (in steps) to the nearest `0`.

**Example.** `[[0,0,0],[0,1,0],[1,1,1]]` gives `[[0,0,0],[0,1,0],[1,2,1]]`.

**Idea.** The naive way runs a BFS from every `1`: far too slow on a big grid. Turn the problem around: start from **all the zeros at once**. Their distance is 0, their neighbours 1, the next ring 2, and so on.

```javascript
function updateMatrix(mat) {
  const rows = mat.length, cols = mat[0].length;
  const dist = Array.from({ length: rows }, () => Array(cols).fill(-1)); // -1 = not visited
  const queue = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mat[r][c] === 0) {
        dist[r][c] = 0;
        queue.push([r, c]);
      }
    }
  }
  for (let i = 0; i < queue.length; i++) {
    const [r, c] = queue[i];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] === -1) {
        dist[nr][nc] = dist[r][c] + 1;            // one step further than its neighbour
        queue.push([nr, nc]);
      }
    }
  }
  return dist;
}
```

**Lesson.** "Distance from each cell to the nearest X" almost always means: multi-source BFS starting from all the X cells. One BFS instead of thousands.

**Complexity.** O(rows × cols) for both exercises.

## Start from the border: think backwards

Some problems look hard because you'd have to start a search from every cell. The trick is to **turn the question around** and start from the border instead.

### Exercise 9: Surrounded regions (medium)

**Problem.** A board of `"X"` and `"O"`. Capture every region of `"O"` that is completely surrounded by `"X"`, by turning it into `"X"`. A region that touches the border can't be surrounded, so it stays.

**Example.**

```
X X X X        X X X X
X O O X   →    X X X X
X X O X        X X X X
X O X X        X O X X
```

The bottom `O` touches the border, so it survives.

**Idea.** Instead of checking each region ("is it surrounded?"), find the **safe** ones: every `O` connected to the border. Mark them `"S"`. Then every `O` left is surrounded.

```javascript
function solve(board) {
  const rows = board.length, cols = board[0].length;
  const stack = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const onBorder = r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
      if (onBorder && board[r][c] === "O") {
        board[r][c] = "S";                      // safe: connected to the border
        stack.push([r, c]);
      }
    }
  }
  while (stack.length) {                        // spread "safe" inwards
    const [r, c] = stack.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] === "O") {
        board[nr][nc] = "S";
        stack.push([nr, nc]);
      }
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === "O") board[r][c] = "X";      // surrounded: capture
      else if (board[r][c] === "S") board[r][c] = "O"; // safe: put back
    }
  }
  return board;
}
```

**Why it works.** A region is surrounded exactly when it can't reach the border. So whatever the border can reach is safe, and everything else is captured. Three passes, one search.

### Exercise 10: Pacific Atlantic water flow (medium to hard)

**Problem.** A grid of heights. The Pacific touches the top and left edges, the Atlantic the bottom and right edges. Rain flows from a cell to a neighbour with a height **lower or equal**. Return every cell from which water can reach **both** oceans.

**Example.** For

```
1 2 2 3 5
3 2 3 4 4
2 4 5 3 1
6 7 1 4 5
5 1 1 2 4
```

the answer is `[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]`.

**Idea.** Simulating the flow from every cell is slow. Go **backwards**: start from each ocean's edge and climb **uphill** (to neighbours with a height greater or equal). The cells reached are those that can drain into that ocean. The answer is the cells reached from both.

```javascript
function pacificAtlantic(heights) {
  const rows = heights.length, cols = heights[0].length;
  const reach = (starts) => {                    // BFS from one ocean's edge
    const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
    const queue = [];
    for (const [r, c] of starts) {
      if (!seen[r][c]) { seen[r][c] = true; queue.push([r, c]); }
    }
    for (let i = 0; i < queue.length; i++) {
      const [r, c] = queue[i];
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr][nc]
            && heights[nr][nc] >= heights[r][c]) { // water flows down, so we climb up
          seen[nr][nc] = true;
          queue.push([nr, nc]);
        }
      }
    }
    return seen;
  };
  const pacificStarts = [], atlanticStarts = [];
  for (let r = 0; r < rows; r++) { pacificStarts.push([r, 0]); atlanticStarts.push([r, cols - 1]); }
  for (let c = 0; c < cols; c++) { pacificStarts.push([0, c]); atlanticStarts.push([rows - 1, c]); }
  const pacific = reach(pacificStarts), atlantic = reach(atlanticStarts);
  const result = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
  return result;
}
```

**Why it works.** Water can go from cell A down to the ocean if and only if you can climb from the ocean up to A. Two multi-source BFS (one per ocean) replace one search per cell.

**Complexity.** O(rows × cols) for both exercises.

## Dynamic programming on grids

When you can only move **right or down**, there are no cycles, so you don't need BFS or DFS. Each cell's answer depends only on the cell above and the cell to the left. Fill the grid row by row: that's dynamic programming (DP).

### Exercise 11: Unique paths with obstacles (medium)

**Problem.** A robot starts in the top-left and must reach the bottom-right, moving only right or down. `1` is an obstacle. How many different paths are there?

**Example.** `[[0,0,0],[0,1,0],[0,0,0]]` gives **2**: around the obstacle by the top, or by the left. `[[1]]` gives **0**.

**Idea.** The number of ways to reach a cell = ways to reach the cell above + ways to reach the cell on the left. An obstacle has 0 ways. You only need one row of memory.

```javascript
function uniquePathsWithObstacles(grid) {
  const cols = grid[0].length;
  const dp = Array(cols).fill(0);   // dp[c] = number of ways to reach column c in the current row
  dp[0] = 1;                        // one way to stand on the start
  for (const row of grid) {
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) dp[c] = 0;            // obstacle: no way through
      else if (c > 0) dp[c] += dp[c - 1];     // from above (old dp[c]) + from the left (dp[c - 1])
    }
  }
  return dp[cols - 1];
}
```

**Why it works.** Before the update, `dp[c]` still holds the value from the row above. Adding `dp[c - 1]` (already updated for this row) gives above + left.

**Complexity.** O(rows × cols) time, O(cols) space.

### Exercise 12: Minimum path sum (medium)

**Problem.** A grid of positive numbers. Go from the top-left to the bottom-right, moving only right or down. Return the smallest possible sum of the numbers on the path.

**Example.** `[[1,3,1],[1,5,1],[4,2,1]]` gives **7**, with the path 1 → 3 → 1 → 1 → 1.

**Idea.** The cheapest way to reach a cell = its own value + the cheaper of (above, left). The first row can only come from the left, and the first column only from above.

```javascript
function minPathSum(grid) {
  const rows = grid.length, cols = grid[0].length;
  const dp = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 && c === 0) dp[r][c] = grid[r][c];
      else if (r === 0) dp[r][c] = dp[r][c - 1] + grid[r][c];       // first row: from the left
      else if (c === 0) dp[r][c] = dp[r - 1][c] + grid[r][c];       // first column: from above
      else dp[r][c] = Math.min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c];
    }
  }
  return dp[rows - 1][cols - 1];
}
```

**When DP, when BFS?** If moves are only right and down: DP. If you can move in all directions and every move costs the same: BFS. If moves have different costs: Dijkstra (exercise 15).

**Complexity.** O(rows × cols) time and space.

## Backtracking: trying a path, then undoing it

When a cell can be used by one path but must stay free for other paths, you mark it, explore, then **unmark** it on the way back. That's backtracking.

### Exercise 13: Word search (medium)

**Problem.** A grid of letters and a word. Can the word be built from letters of neighbouring cells (up, down, left, right), using each cell at most once?

**Example.**

```
A B C E
S F C S
A D E E
```

`"ABCCED"` gives **true**, `"SEE"` gives **true**, `"ABCB"` gives **false** (the B would be used twice).

**Idea.** Try each cell as a starting point. From there, a recursive DFS checks letter by letter. Mark the current cell with `"#"` so the path can't use it twice, and put the letter back when you return.

```javascript
function exist(board, word) {
  const rows = board.length, cols = board[0].length;
  const dfs = (r, c, i) => {
    if (i === word.length) return true;                    // every letter matched
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[i]) return false;
    const saved = board[r][c];
    board[r][c] = "#";                                      // used on this path
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1)
               || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = saved;                                    // undo: free it for other paths
    return found;
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

**The difference with islands.** In exercise 4, a visited cell stays visited forever, because an island is counted once. Here, a cell used by one failed attempt must be free again for the next attempt. That's why we undo the mark.

**Complexity.** O(rows × cols × 3^L), where L is the word length: from each letter, at most 3 new directions (you can't go back). It's exponential, but fine for short words. The `||` stops as soon as one path works.

## Advanced: BFS with extra state, and Dijkstra

Two hard classics. If you understand them, you've seen almost every grid trick.

### Exercise 14: Shortest path with obstacle elimination (hard)

**Problem.** A grid of `0` (free) and `1` (wall). You may knock down **at most k walls**. Return the minimum number of steps from the top-left to the bottom-right, or `-1`.

**Example.** With `k = 1`:

```
0 0 0
1 1 0
0 0 0
0 1 1
0 0 0
```

the answer is **6**: go right, right, down, down, then knock down the wall at (3,2) and go down. Without knocking anything down, it would take 10 steps.

**Idea.** Your position alone isn't enough to describe where you are: being at a cell with 1 wall left to break is better than being there with 0. So the **state** is (row, col, walls left). Run a normal BFS on these states. To avoid useless work, remember for each cell the most walls you had left when you got there, and only come back if you have more.

```javascript
function shortestPath(grid, k) {
  const rows = grid.length, cols = grid[0].length;
  // best[r][c] = most walls left when we reached (r, c); more is better
  const best = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const queue = [[0, 0, k, 0]];                  // row, col, walls left, steps
  best[0][0] = k;
  for (let i = 0; i < queue.length; i++) {
    const [r, c, left, steps] = queue[i];
    if (r === rows - 1 && c === cols - 1) return steps;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const nextLeft = left - grid[nr][nc];       // a wall costs one break
      if (nextLeft >= 0 && nextLeft > best[nr][nc]) {
        best[nr][nc] = nextLeft;
        queue.push([nr, nc, nextLeft, steps + 1]);
      }
    }
  }
  return -1;
}
```

**Lesson.** When a problem adds a resource (breaks, keys, fuel, remaining moves), put it in the BFS state. This also works for "collect all the keys" or "you can jump k times" problems.

**Complexity.** O(rows × cols × k) in the worst case.

### Exercise 15: Path with minimum effort, Dijkstra (medium to hard)

**Problem.** A grid of heights. A route's **effort** is the biggest height difference between two consecutive cells on it. Find the route from the top-left to the bottom-right with the smallest effort.

**Example.** `[[1,2,2],[3,8,2],[5,3,5]]` gives **2**: the route 1 → 3 → 5 → 3 → 5 never climbs or drops more than 2.

**Idea.** Moves no longer all cost the same, so plain BFS isn't enough. Use **Dijkstra**: always continue from the cell with the smallest effort so far, using a **min-heap** (priority queue). The effort to reach a neighbour is `max(current effort, height difference)`. JavaScript has no built-in heap, so you write a small one.

```javascript
class MinHeap {                                  // entries are arrays; sorted by entry[0]
  constructor() { this.a = []; }
  size() { return this.a.length; }
  push(x) {
    const a = this.a; a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]]; i = p;
    }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]]; i = m;
      }
    }
    return top;
  }
}

function minimumEffortPath(heights) {
  const rows = heights.length, cols = heights[0].length;
  const effort = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  effort[0][0] = 0;
  const heap = new MinHeap();
  heap.push([0, 0, 0]);                          // effort, row, col
  while (heap.size()) {
    const [e, r, c] = heap.pop();
    if (e > effort[r][c]) continue;              // outdated entry: a better one was found
    if (r === rows - 1 && c === cols - 1) return e;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const next = Math.max(e, Math.abs(heights[nr][nc] - heights[r][c]));
      if (next < effort[nr][nc]) {
        effort[nr][nc] = next;
        heap.push([next, nr, nc]);
      }
    }
  }
  return 0;
}
```

**Why it works.** The heap always gives the cell with the smallest effort still to process. When the target comes out of the heap, no cheaper route can exist, because every other route already costs at least as much.

**Complexity.** O(rows × cols × log(rows × cols)), because of the heap.

**BFS vs Dijkstra in one sentence.** Every move costs the same: BFS with a queue. Moves cost different amounts: Dijkstra with a heap.

## Cheat sheet: which technique for which question

Read the question, find the key words, and pick the technique.

| If the question says… | Use | Exercises |
| --- | --- | --- |
| Count groups, fill an area, size of a region | DFS (stack) or BFS, "scan then sink" | 3, 4, 5 |
| Minimum number of steps, every move costs the same | BFS (queue) | 6, and the ship challenge |
| Spreads from several points at once, distance to the nearest X | Multi-source BFS: all sources in the queue first | 7, 8 |
| "Connected to the border", "can reach the edge" | Start from the border and search inwards | 9, 10 |
| Only right and down, count paths or minimum sum | Dynamic programming, row by row | 11, 12 |
| Find a word or a path, each cell used once per path | Backtracking: mark, explore, unmark | 13 |
| Extra resource (breaks, keys, fuel) | BFS with the resource in the state | 14 |
| Moves cost different amounts | Dijkstra with a min-heap | 15 |
| Read or transform the matrix in place | Index work: walls, transpose, reverse | 1, 2 |

**Five checks before you submit:**

1. Empty grid or a single cell: does it still work?
2. Start or target blocked: return `-1`?
3. Are you counting **moves** or **cells**?
4. Marking visited when a cell **joins** the queue?
5. Allowed to change the input? If not, copy it or use a `seen` matrix.

**Suggested order to practise:** 3 → 4 → 5 → 6 → 7 → 8 → 1 → 2 → 11 → 12 → 9 → 13 → 10 → 14 → 15. Redo the ones you missed two days later, from memory.
