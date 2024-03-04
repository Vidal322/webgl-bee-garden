import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
	constructor(scene) {
		super(scene);
	}
	
	display() {

        this.scene.pushMatrix();
        this.scene.scale(10, 1, 10);
        this.scene.translate(0.5, -2, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();

        
        this.scene.pushMatrix();
        this.scene.scale(10, 1, 10);
        this.scene.translate(0.5, 0, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();

        
        this.scene.pushMatrix();
        this.scene.scale(10, 2, 1);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.translate(0.5, 0, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(1, 2, 10);
        this.scene.rotate(-Math.PI / 2, 0, 0, 1);
        this.scene.translate(0.5, 0, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(1, 2, 10);
        this.scene.rotate(-Math.PI / 2, 0, 0, 1);
        this.scene.translate(0.5, 10, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.scale(10, 2, 1);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.translate(0.5, 10, 0.5);
        this.scene.quad.display();
        this.scene.popMatrix();
    }
}

