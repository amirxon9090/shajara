let lists = [];

function treeList(
    father = null,
    container = document.getElementById("tree")
) {
    for (let i = 0; i < lists.length; i++) {
        if (lists[i].father === father) {
            let div = document.createElement("div");
            div.className = father ? "child card" : "card";
            div.innerHTML = "<b>" + lists[i].name + "</b>";
            container.appendChild(div);
            treeList(lists[i].name, div);
        }
    }
}

function addElement() {
    let name = document.getElementById("childName").value.trim();
    let father = document.getElementById("parentName").value.trim();

    if (!name) return alert("Ismni kiriting");

    lists.push({
        name: name,
        father: father ? father : null
    });

    document.getElementById("tree").innerHTML = "";
    treeList();
}
function addElement1() {
    let name = document.getElementById("childName").value.trim();
    let father = document.getElementById("parentName").value.trim();

    if (!name) return alert("Ismni kiriting");

    lists.pop({
        name: name,
        father: father ? father : null
    });

    document.getElementById("tree").innerHTML = "";
    treeList();
}
treeList();