### Time and Space complexity of BFS
<iframe src="https://www.youtube.com/embed/Jf2vNh9fNVc" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### Time complexity of BFS

   - In computer science, the [Time complexity](https://en.wikipedia.org/wiki/Time_complexity) is the computational complexity that describes the amount of time it takes to run an algorithm.
   - With an adjacency list, every reachable vertex is enqueued and dequeued once, and when a vertex is dequeued its adjacency list is read once. So BFS takes O(|V| + |E|) time, where |V| and |E| are the numbers of vertices and edges.
   - With an adjacency matrix, finding the neighbours of a vertex means reading a whole row of |V| entries, so BFS takes O(|V|<sup>2</sup>) time.

### Space complexity of BFS

   - [Space complexity](https://courses.cs.northwestern.edu/311/html/space-complexity.html) is a measure of the amount of working storage an algorithm needs. That means how much memory, in the worst case, is needed at any point in the algorithm.
   - BFS needs a visited array of size |V| and a queue. The queue holds the vertices that have been discovered but not yet explored, which is at most all the vertices of about one level (the widest level of the traversal).
   - So the extra space is O(|V|), where |V| is the number of vertices.
   - In the worst case, for example a source connected directly to every other vertex, almost all vertices are in the queue at the same time.



