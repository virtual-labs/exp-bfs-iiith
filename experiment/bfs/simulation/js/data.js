    var graphs = [
    function(){
        g.addNode("1");
        g.addNode("2");
        g.addNode("3");
        g.addNode("4");
        g.addNode("5");
        g.addEdge("1", "2", 8);
        g.addEdge("1", "3", 9);
        g.addEdge("1", "4", 10);
        g.addEdge("2", "3", 11);
        g.addEdge("2", "5", 15);
    }
    
    ];

var a=[[[{ id: 1, label: ' 0 ' },
        { id: 2, label: ' 1 ' },
        { id: 3, label: ' 2 ' },
        { id: 4, label: ' 3 ' },
        { id: 5, label: ' 4 ' },

    
    ],
    [
    { from: 1, to: 2, id: "8" },
        { from: 1, to: 3, id: "9" },
        { from: 1, to: 4, id: "10" },
        { from: 2, to: 3, id: "11" },
        { from: 2, to: 5, id: "15" },
    
    ]
    ]
  ];

// More directed graphs. Node ids start at 1; labels start at 0, as in the
// first graph (label = id - 1).
var moreGraphs = [
  [6, [[1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6]]],
  [7, [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [5, 7], [6, 7], [4, 1]]],
  [6, [[1, 2], [1, 4], [2, 3], [4, 3], [3, 5], [4, 6], [6, 5], [5, 2]]],
];
moreGraphs.forEach(function (spec) {
  var n = spec[0],
    pairs = spec[1];
  var visNodes = [],
    visEdges = [];
  for (var v = 1; v <= n; v++) {
    visNodes.push({ id: v, label: " " + (v - 1) + " " });
  }
  pairs.forEach(function (pr, k) {
    visEdges.push({ from: pr[0], to: pr[1], id: String(100 + k) });
  });
  a.push([visNodes, visEdges]);
  graphs.push(function () {
    for (var v = 1; v <= n; v++) {
      g.addNode(String(v));
    }
    pairs.forEach(function (pr, k) {
      g.addEdge(String(pr[0]), String(pr[1]), 100 + k);
    });
  });
});

// The graph shown on this page. "New graph" reloads the page; a graph
// different from the last one is chosen each time.
var graphIndex = (function () {
  var last = -1;
  try {
    last = parseInt(sessionStorage.getItem("bfsGraphIndex"), 10);
  } catch (e) {}
  var choice = Math.floor(Math.random() * a.length);
  if (a.length > 1 && choice === last) {
    choice = (choice + 1) % a.length;
  }
  try {
    sessionStorage.setItem("bfsGraphIndex", choice);
  } catch (e) {}
  return choice;
})();
