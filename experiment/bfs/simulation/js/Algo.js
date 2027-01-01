class Graph {
    constructor() {
        this.edges = {};
        this.nodes = [];
        this.visited = new Array(100);
        this.visited.fill(0);
    }

    addNode(node) {
        this.nodes.push(node);
        this.edges[node] = [];
    }

    addEdge(node1, node2, id) {
        this.edges[node1].push({ node: node2, id: id });
    }
bfs(root) {
    var count = 0;
    var edgearr = [];
    var cnt = 0;
    var que = [root];
    var visited = new Array(1000);
    visited.fill(0);
    visited[root] = 1;
    while (que.length != 0) {
        var current = que.shift();
        bfs_demo.par[cnt++] = count;
        edgearr[count++] = current;
        for (var i = 0; i < g.edges[current].length; i++) {
            if (visited[g.edges[current][i].node] == 0) {
                visited[g.edges[current][i].node] = 1;
                que.push(g.edges[current][i].node);
                edgearr[count++] = g.edges[current][i];
            }
        }
        edgearr[count++] = current;
    }
    return edgearr;
}
bfs_ex(root) {
    var edgearr = [];
    var count = 0;
    var que = [root];
    var visited = new Array(1000);
    visited.fill(0);
    visited[root] = 1;
    while (que.length != 0) {
        var current = que.shift();
        edgearr[count++] = current;
        for (var i = 0; i < g.edges[current].length; i++) {
            if (visited[g.edges[current][i].node] == 0) {
                visited[g.edges[current][i].node] = 1;
                que.push(g.edges[current][i].node);
            }
        }
    }
    return edgearr;
}
bfs_pra_que(root,que,check) {
    var edgearr = [];
    var return_arr = [];
    var count = 0;
    if(check==0){
        g.visited = new Array(100);
        g.visited.fill(0);    
        }
    g.visited[root] = 1;
    var dist = new Array(1000);
    dist.fill(100000);
    dist[root] = 0;
        var current = que.shift();
        for (var i = 0; i < g.edges[current].length; i++) {
            var temp = que.indexOf(g.edges[current][i].node);
            if (g.visited[g.edges[current][i].node] == 0 && temp==-1) {
                g.visited[g.edges[current][i].node] = 1;
                que.push(g.edges[current][i].node);
                edgearr[count] = g.edges[current][i];
                dist[g.edges[current][i].node] = dist[current] + 1;
            }
        }
    return que;
    }

bfs_pra(root) {
    var edgearr = [];
    var count = 0;
    var que = [root];
    var visited = new Array(1000);
    visited.fill(0);
    visited[root] = 1;
    var dist = new Array(1000);
    dist.fill(100000);
    dist[root] = 0;
    while (que.length != 0) {
        var current = que.shift();
        for (var i = 0; i < g.edges[current].length; i++) {
            if (visited[g.edges[current][i].node] == 0) {
                visited[g.edges[current][i].node] = 1;
                que.push(g.edges[current][i].node);
                edgearr[count] = g.edges[current][i];
                dist[g.edges[current][i].node] = dist[current] + 1;
            }
        }
    }
    return dist;
    }
}
let g = new Graph();

// Checks a student's BFS order (node ids, source first) against the graph.
// Any valid BFS order is accepted: the unvisited neighbours of the node at
// the front of the queue may come in any order, but all of them must come
// before the neighbours of the next node in the queue.
// Returns { valid, allowed (ids that may come next), from (node being
// explored), queue (ids still waiting in the queue), pos (first wrong index) }.
function bfsNext(order) {
  var P = order.map(String);
  var disc = {};
  disc[P[0]] = true;
  var head = 0,
    pos = 1;
  while (head < pos) {
    var u = P[head];
    var group = g.edges[u]
      .map(function (e) {
        return String(e.node);
      })
      .filter(function (v) {
        return !disc[v];
      });
    while (group.length) {
      if (pos == P.length) {
        return { valid: true, allowed: group, from: u, queue: P.slice(head + 1) };
      }
      var i = group.indexOf(P[pos]);
      if (i == -1) {
        return { valid: false, allowed: group, from: u, queue: P.slice(head + 1, pos), pos: pos };
      }
      group.splice(i, 1);
      disc[P[pos]] = true;
      pos++;
    }
    head++;
  }
  if (pos < P.length) {
    return { valid: false, allowed: [], from: null, queue: [], pos: pos };
  }
  return { valid: true, allowed: [], from: null, queue: [] };
}

// Node ids reachable from src (following the edge directions).
function bfsReachable(src) {
  var seen = [String(src)];
  for (var i = 0; i < seen.length; i++) {
    g.edges[seen[i]].forEach(function (e) {
      if (seen.indexOf(String(e.node)) == -1) seen.push(String(e.node));
    });
  }
  return seen;
}
