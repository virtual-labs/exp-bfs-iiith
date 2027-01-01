### An Introduction to BFS Concept
<iframe src="https://www.youtube.com/embed/fYXwV7e_vlc" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>


### Definition

  -  Breadth First Search (BFS) is a technique for traversing a finite graph. Starting from a source vertex, BFS visits all vertices one edge away, then all vertices two edges away, and so on. A queue is used to remember the vertices that have been discovered but not yet explored. In an unweighted graph, BFS finds the shortest path (fewest edges) from the source to every reachable vertex.
  -  Here we start traversing from a selected node (source node) and traverse the graph layer by layer (level by level): first the neighbours of the source (nodes directly connected to it), then their unvisited neighbours, and so on. We move to the next level only after the current level has been traversed completely.
  -  In short:
    1. Move horizontally and visit all the nodes of the current layer/level.
    2. Move to the next layer.

### An example which explains BFS
<img src="images/bfs.png"/>

### BFS Applications

   - **Path and Minimum Spanning Tree for unweighted graph**

     - In an unweighted graph, the shortest path is the path with least number of edges.
     - With Breadth First Search, we always reach a vertex from given source using the minimum number of edges.
     - Also, in case of unweighted graphs, any spanning tree is Minimum Spanning Tree and we can use either Depth or Breadth first traversal for finding a spanning tree.
     - In Peer to Peer Networks like BitTorrent, Breadth First Search is used to find all neighbour nodes.

  -  **Finding nearby locations**
    Breadth First Search can find all locations within a given number of steps (road links) of a starting point, for example in maps and navigation systems.
    
  -  **Cycle Detection in Undirected Graph**
    In an undirected graph, either Breadth First Search or Depth First Search can be used to detect a cycle.<br>
    In a directed graph, cycles are usually detected with Depth First Search; a BFS-based method (Kahn's topological sort) can also detect them.
    
  -  **Finding all nodes within one connected component**
    We can either use Breadth First or Depth First Traversal to find all nodes reachable from a given node.


