"use strict";
var Fudgi;
(function (Fudgi) {
    window.addEventListener("load", start); // call start when load completed
    function start() {
        let ƒ = FudgeCore;
        let mesh = new ƒ.MeshTorus(""); // create a simple mesh representing a cube
        let material = new ƒ.Material("Texture", FudgeCore.ShaderLitTextured); // create a material with the default texture for testing
        let node = new ƒ.Node("Baum"); // create a node as the scene graph
        node.addComponent(new ƒ.ComponentMesh(mesh)); // refer the mesh to the node
        node.addComponent(new ƒ.ComponentMaterial(material)); // refer the material to the node
        node.getComponent(ƒ.ComponentMesh).mtxPivot.rotate(new ƒ.Vector3(-30, 30, -15)); // rotate the mesh
        let cmpCamera = new ƒ.ComponentCamera(); // setup a camera
        cmpCamera.mtxPivot.translateZ(-5); // move the camera back
        cmpCamera.mtxPivot.translateY(0);
        let viewport = new ƒ.Viewport(); // create a viewport to manage rendering of the graph to the canvas via the camera
        viewport.initialize("Viewport", node, cmpCamera, document.querySelector("canvas"));
        viewport.draw(); // render
    }
})(Fudgi || (Fudgi = {}));
