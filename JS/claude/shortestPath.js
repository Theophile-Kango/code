const shortestPath = grid => {
    // 1. SIZE + BLOCKED
    const rows = grid.length, cols = grid[0].length;
    if(grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return -1;

    // 2. DISTANCES (-1 = not visited)
    const dist = grid.map(row => row.map(() => -1));
    dist[0][0] = 0;

    // 3. QUEUE + DIRECTIONS
    const queue = [[0, 0]];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    // 4. LOOP: Take next, arrived?
    for(let i = 0; i < queue.length; i++){
        const [r, c] = queue[i];
        if(r === rows - 1 && c === cols - 1) return dist[r][c];

        // 5. NEIGHBOURS: inside, water, new -> mark + push
        for(const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if(nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0 && dist[nr][nc] === -1){
                dist[nr][nc] = dist[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }
    return -1;
}