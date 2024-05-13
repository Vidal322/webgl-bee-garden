import { CGFobject } from "../lib/CGF.js";
/**
 * MyFlower
 * @constructor
 * @param scene - Reference to MyScene object
 */

export class MyFlower extends CGFobject {

    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    display() {
        super.display();
    }
}