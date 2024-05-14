import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';
/**
 * MyPetal
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPetal extends CGFobject {
	constructor(scene, height, angle) {
		super(scene);
		this.height = height;
		this.angle = angle;
		this.triangle0 = new MyTriangle(scene);
		this.triangle1 = new MyTriangle(scene);
	}
	
	display() {
		this.scene.pushMatrix();
		this.triangle0.display();
		this.scene.popMatrix();

		this.scene.pushMatrix();
		this.scene.translate(0, -1, 0);
		this.scene.rotate(-this.angle, 1, 0, 0);
		this.scene.translate(0, -1, 0);
		this.scene.rotate(Math.PI, 1, 0, 0);
		this.triangle1.display();
		this.scene.popMatrix();
	}
}