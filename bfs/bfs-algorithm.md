### Let's see concept of BFS
<iframe src="https://www.youtube.com/embed/ivW2JAF9-Tw" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>


### BFS Algorithm

The algorithm starts at the source node and visits all of its neighbours. It then takes the earliest discovered node from the queue and visits its unvisited neighbours, and so on. Because a node is marked as visited when it is added to the queue, every node is added to the queue at most once.

**STEP 1**: Set visited as 0 for all nodes in the graph.

**STEP 2**: Set visited as 1 for the selected source node and enqueue it.

**STEP 3**: Dequeue a node N from the queue (N is the current node).

**STEP 4**: For each neighbour M of N whose visited is 0: set visited of M as 1 and enqueue M.

**STEP 5**: Repeat steps 3 and 4 until the queue is empty.

**STEP 6**: EXIT

The nodes in the order they are dequeued (which is also the order they are enqueued) form the BFS order. The simulations in this experiment follow these steps.

### An example which explains BFS Algorithm
<img src="images/bfs_steps.png"/>

Note: in this example, a node's visited value is set to 1 when it is dequeued, and a neighbour is enqueued only if its visited is 0 and it is not already in the queue. This gives the same BFS order as the steps above.
