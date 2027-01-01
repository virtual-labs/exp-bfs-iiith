### Differences between BFS and DFS

**Key Differences Between BFS and DFS:**

   - BFS visits vertices level by level (all vertices one edge away, then two edges away, and so on), while DFS goes as deep as possible along one path before backtracking.
   - Queue data structure is used in BFS. On the other hand, DFS uses a stack or recursion.
   - BFS keeps a whole level of vertices in its queue, while DFS keeps only the current path on its stack. DFS often uses less memory, but in the worst case both use O(|V|) extra space.
   - In an unweighted graph, BFS finds the shortest path (fewest edges) from the source to every vertex; DFS does not guarantee shortest paths.
   - Both take O(|V| + |E|) time with an adjacency list.
   - DFS constructs narrow and long trees whereas BFS constructs wide and short trees.

### BFS traversal on example graph

   - We have a graph whose vertices are A, B, C, D, E, F, G. Considering A as the starting point, the steps involved in the process are:
   - Vertex A is expanded and stored in the queue.
   - Vertices B, D, and G, as successors of A, are expanded and stored in the queue. Meanwhile, Vertex A is removed.
   - Now B at the front end of the queue is removed along with storing its successor vertices E and F.
   - Vertex D at the front end of the queue is removed, and its connected node F has already been visited.
   - Vertex G is removed from the queue, and it has successor E which has already been visited.
   - Now E and F are removed from the queue, and its successor vertex C is traversed and stored in the queue.
   - At last C is also removed and the queue is now empty which means we are done.
   - The generated Output is – A, B, D, G, E, F, C.

<img src="images/bfs-example.svg" alt="BFS on the example graph starting from A"/>

### DFS traversal on example graph
Similar to BFS, let's take the same graph for performing DFS operations. The steps involved in the process are:

   - Considering A as the starting vertex which is explored and stored in the stack. 
   - B, the successor vertex of A, is stored in the stack.
   - Vertex B has two successors E and F, among them alphabetically E is explored first and stored in the stack.
   - The successor of vertex E, i.e., G is stored in the stack.
   - Vertex G has two connected vertices, and both have already been visited, so G is popped out from the stack.
   - Similarly, E is also removed.
   - Now vertex B is at the top of the stack, its other node(vertex) F is explored and stored in the stack.
   - Vertex F has two successors C and D, between which C is traversed first and stored in the stack.
   - Vertex C has only one predecessor which has already been visited, so it is removed from the stack.
   - Vertex D, the other successor of F, is now visited and stored in the stack.
   - Since vertex D does not have any unvisited neighbours, D is removed from the stack.
   - Similarly, F, B and A are also popped out from the stack.
   - The generated output is – A, B, E, G, F, C, D.

<img src="images/dfs-example.svg" alt="DFS on the example graph starting from A"/>


