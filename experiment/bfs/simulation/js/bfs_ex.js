function resetedge(edgeID) {
if (edgeID) {
    var clickedEdge = edges.get(edgeID);
    clickedEdge.color = {
        color: '#808080',
        highlight: '#808080',
        highlightwidth: 0
    };
    clickedEdge.width = 2.0;
    clickedEdge.selectionWidth = 0;
    edges.update(clickedEdge);}
}
function resetnode(nodeID) {
if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
        border: "#98CB3B",
        background: "white"
    }
    clickedNode.font = {
        color: "black"
    }
    nodes.update(clickedNode);}
}
function regen(){
    location.reload();
}
function reset() {
  for (var i = 0; i < bfs_exercise.order.length; i++) {
    resetnode(bfs_exercise.order[i]);
  }
  bfs_exercise = new bfs_class();
  document.getElementById("ins").innerHTML = "Execution is reset. Select a source node for BFS.";
}
function nodeLabel(id) {
  return String(nodes.get(Number(id)).label).trim();
}
function labelList(ids) {
  return ids.map(nodeLabel).join(", ");
}
// Returns the result message for a complete answer.
function checkSequence(order) {
  for (var k = 1; k < order.length; k++) {
    var info = bfsNext(order.slice(0, k));
    if (info.allowed.indexOf(String(order[k])) == -1) {
      if (info.allowed.length == 0) {
        return "Incorrect! Node <b>" + nodeLabel(order[k]) + "</b> (position " + (k + 1) +
          ") is not reachable from the source node.";
      }
      return "Incorrect! Node <b>" + nodeLabel(order[k]) + "</b> (position " + (k + 1) +
        ") cannot come next. At that point BFS is exploring node <b>" + nodeLabel(info.from) +
        "</b>, so the next node must be one of its unvisited neighbours.";
    }
  }
  var missing = bfsReachable(order[0]).filter(function (v) {
    return order.map(String).indexOf(v) == -1;
  });
  if (missing.length) {
    return "Incorrect! The sequence is incomplete: node(s) " + labelList(missing) +
      " are reachable from the source but are not in your sequence.";
  }
  return "Correct! This is a valid BFS order from node <b>" + nodeLabel(order[0]) + "</b>.";
}
function submit() {
  var ins = document.getElementById("ins");
  if (bfs_exercise.done == 1) {
    return;
  }
  if (bfs_exercise.order.length == 0) {
    ins.innerHTML = "Select a source node and then the nodes in BFS order before clicking <b>Submit</b>.";
    return;
  }
  bfs_exercise.done = 1;
  var result = checkSequence(bfs_exercise.order);
  ins.innerHTML = "Your sequence: " + labelList(bfs_exercise.order) + "<br>" + result +
    (result.indexOf("Correct!") == 0 ? "" : "<br>Click <b>Reset</b> to try again.");
}
class bfs_class {
  constructor() {
    this.order = []; // node ids in the order the student clicked them
    this.done = 0;
  }
}
addedEdges = 0;
let bfs_exercise = new bfs_class(); 
var nodes = new vis.DataSet (a[graphIndex][0]);
var edges = new vis.DataSet (a[graphIndex][1]);
graphs[graphIndex]();
var container = document.getElementById('graph');
var data = {
nodes: nodes,
edges: edges};
var graph = new vis.Network(container, data, {});
handlers();
graph.setOptions({
clickToUse:true,
nodes: {
    borderWidth: 1,
    borderWidthSelected: 1,
    chosen: false,
    font: { color: 'black' },
    shape:"circle",
    scaling:{
      label:{
        enabled:true,
        min:35,
        max:35
      },
    },
    value: 1,
    color: {
        border: "#98CB3B",
        background: "#ffffff",
        highlight: {
            border: "#98CB3B",
            background: "#ffffff",
        },
        hover: {
            border: "#98CB3B",
            background: "#ffffff",
        }
    }
},
interaction: {
    dragView: false,
    zoomView: false,
    selectConnectedEdges: false,
    hover: true,
    hoverConnectedEdges: false,
    keyboard: {
        enabled: true,
        bindToWindow: true
    },
    navigationButtons: true,
    zoomView: false
},
physics: {
    enabled: false,
    stabilization: false
},
edges: {
    scaling:{
        min:1,
        max:3,
        label:{
            enabled:true,
            min:20,
            max:20
        }
    },
    hoverWidth:0,
    value:1,
    selectionWidth: 0,
    font: { background: 'white' },
    width: 2,
    labelHighlightBold: false,
    color: {
        inherit: false,
        color: "#808080",
        opacity: 2.0
    },
    chosen: {
        inherit: false
    },
    arrows: {
        to: { enabled: true, scaleFactor: 1, type: 'arrow' },
        middle: { enabled: false, scaleFactor: 1, type: 'arrow' },
        from: { enabled: false, scaleFactor: 1, type: 'arrow' }
    },
    chosen: {
    },
    physics: false
    }
});
var networkCanvas = document.getElementById("graph").getElementsByTagName("canvas")[0];
 function changeCursor(newCursorStyle){
    networkCanvas.style.cursor = newCursorStyle;
 }
 function changeEventCursor(eventName,cursorType){
   graph.on(eventName, function() {
     changeCursor(cursorType);
   });
 }
 graph.on('hoverNode', function () {
    changeCursor('pointer');
 });
 graph.on('blurNode', function () {
    changeCursor('default');
 });
 graph.on('hoverEdge', function () {
    changeCursor('default');
 });
 graph.on('blurEdge', function () {
    changeCursor('default');
 });
 graph.on('dragStart', function () {
    changeCursor('grabbing');
 });
 graph.on('dragging', function () {
    changeCursor('grabbing');
 });
 graph.on('dragEnd', function () {
    changeCursor('grab');
 });
function clickednode(nodeID) {
if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
        border: "black",
        background: "#98CB3B"
    }
    clickedNode.font = {
        color: "white"
    }
    nodes.update(clickedNode);}
}

function clickednode1(nodeID) {
if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
        border: "black",
        background: "#2C9AD1"
    }
    clickedNode.font = {
        color: "white"
    }
    nodes.update(clickedNode);    }
}

function clickednodeid(nodeID) {
if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    nodes.update(clickedNode);
    return clickedNode.label;}
}

graph.on("click", function (params) {
  var id = params["nodes"]["0"];
  if (id == null) {
    return;
  }
  var ins = document.getElementById("ins");
  var st = bfs_exercise;
  if (st.done == 1) {
    ins.innerHTML += "<br>Your answer has been checked. Click <b>Reset</b> or <b>New graph</b> to try again.";
    return;
  }
  if (st.order.length == 0) {
    st.order.push(id);
    clickednode1(id);
    ins.innerHTML = "Source node: <b>" + nodeLabel(id) + "</b><br>Click the nodes in BFS order, then click <b>Submit</b>.";
    return;
  }
  if (st.order.indexOf(id) != -1) {
    ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is already in your sequence: " + labelList(st.order);
    return;
  }
  st.order.push(id);
  clickednode(id);
  ins.innerHTML = "Source node: <b>" + nodeLabel(st.order[0]) + "</b><br>Your sequence: " + labelList(st.order) +
    "<br>Click the next node, or <b>Submit</b> when your sequence is complete.";
});
function handlers()
{ 
    document.getElementById("reset").onclick = function() { reset(); };
    document.getElementById("New_graph").onclick = function() { regen(); };
    document.getElementById("Submit").onclick = function() { submit(); };
};
