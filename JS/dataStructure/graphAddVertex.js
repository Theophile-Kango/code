class Graph {
    constructor() {
        this.adjanceyList = {};
    }
    addVertex(vertex) {
        if(!this.adjanceyList[vertex]) this.adjanceyList[vertex] = [];
    }

    addEdge(v1, v2) {
        this.adjanceyList[v1].push(v2);
        this.adjanceyList[v2].push(v1);
    }

    removeEdge(vertex1, vertex2) {
        this.addVertex[vertex1] = this.adjanceyList[vertex1].filter(
            v => v !== vertex2
        );
        this.addVertex[vertex2] = this.adjanceyList[vertex2].filter(
            v => v !== vertex1
        );
    }

    removeVertex(vertex) {
        while(this.adjanceyList[vertex].length){
            const adjacentVertex = this.adjanceyList[vertex].pop();
            this.removeEdge(vertex, adjacentVertex);
        }

        delete this.adjanceyList[vertex]
    }

    dephtFirstRecursive(start) {
        const result = [];
        const visited = {};
        const adjacencyList = this.adjanceyList;

        (function dfs(vertex){
            if(!vertex) return null;
            visited[vertex] = true;
            result.push(vertex);
            adjacencyList[vertex].forEach(neighbor => {
                if(!visited[neighbor]){
                    return dfs(neighbor)
                }
            })
        })(start);

        return result;
    }
}

let g = new Graph();
// g.addVertex("Dallas");
// g.addVertex("Tokyo");
// g.addVertex("Aspen");
// g.addEdge("Dallas","Aspen");
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");

g.addEdge("A","B");
g.addEdge("A","C");
g.addEdge("B","D");
g.addEdge("C","E");
g.addEdge("D","E");
g.addEdge("D","F");
g.addEdge("E","F");

