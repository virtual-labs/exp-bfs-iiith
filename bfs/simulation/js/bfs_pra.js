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
  for (var i = 0; i < bfs_practice.order.length; i++) {
    resetnode(bfs_practice.order[i]);
  }
  bfs_practice = new bfs_class();
  document.getElementById("ins").innerHTML = "Execution is reset. Select the source node for BFS.";
}
class bfs_class {
  constructor() {
    this.order = []; // node ids in the order the student visited them
    this.done = 0;
  }
}
addedEdges = 0;
let bfs_practice = new bfs_class();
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
        border: '#B22222',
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
        background: " #2C9AD1"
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

function nodeLabel(id) {
  return String(nodes.get(Number(id)).label).trim();
}
function labelList(ids) {
  return ids.length ? ids.map(nodeLabel).join(", ") : "empty";
}
function bfsPrompt(info) {
  return "Current node (removed from the queue): <b>" + nodeLabel(info.from) + "</b>. Queue: " +
    labelList(info.queue) + "<br>Select an unvisited neighbour of <b>" + nodeLabel(info.from) + "</b>.";
}
function bfsDoneText() {
  return "BFS order: " + labelList(bfs_practice.order);
}
graph.on("click", function (params) {
  var id = params["nodes"]["0"];
  if (id == null) {
    return;
  }
  var ins = document.getElementById("ins");
  var st = bfs_practice;
  if (st.done == 1) {
    ins.innerHTML = "BFS is already done. " + bfsDoneText() + "<br>Click <b>Reset</b> or <b>New graph</b> to practise again.";
    return;
  }
  if (st.order.length == 0) {
    st.order.push(id);
    clickednode1(id);
    var first = bfsNext(st.order);
    if (first.allowed.length == 0) {
      st.done = 1;
      ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> has no outgoing edges, so BFS is done! " + bfsDoneText();
      return;
    }
    ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is selected as the source node.<br>" + bfsPrompt(first);
    return;
  }
  var info = bfsNext(st.order);
  if (st.order.indexOf(id) != -1) {
    ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is already visited.<br>" + bfsPrompt(info);
    return;
  }
  if (info.allowed.indexOf(String(id)) == -1) {
    ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is incorrect: it is not an unvisited neighbour of <b>" +
      nodeLabel(info.from) + "</b>, the node BFS is exploring.<br>" + bfsPrompt(info);
    return;
  }
  st.order.push(id);
  clickednode(id);
  var next = bfsNext(st.order);
  if (next.allowed.length == 0) {
    st.done = 1;
    ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is visited. All nodes reachable from the source are visited, so BFS is done!<br>" + bfsDoneText();
    return;
  }
  var moved = next.from != info.from
    ? "<b>" + nodeLabel(info.from) + "</b> has no more unvisited neighbours, so the next node is removed from the queue.<br>"
    : "";
  ins.innerHTML = "Node <b>" + nodeLabel(id) + "</b> is visited and added to the queue.<br>" + moved + bfsPrompt(next);
});
function handlers()
{ 
    document.getElementById("reset").onclick = function() { reset(); };
    document.getElementById("New_graph").onclick = function() { regen(); };
};
