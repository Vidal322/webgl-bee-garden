import {CGFobject} from '../lib/CGF.js';
import { MyFlower } from './MyFlower.js';
/**
 * MyGarden
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyGarden extends CGFobject {
    
	constructor(scene, lines, columns) {
		super(scene);
		this.lines = lines;
		this.columns = columns;
		this.flowers = [];

		for (let i = 0; i < this.lines; i++) {
			this.flowers.push([]);
			for (let j = 0; j < this.columns; j++) {
				let flower = new MyFlower(scene, 3);
				this.flowers[i].push(flower);
			}
		}
	}

	display() {

		for (let i = 0; i < this.lines; i++) {
			for (let j = 0; j < this.columns; j++) {
				this.scene.pushMatrix();
				this.scene.translate(i * 4, 0, j * 4);
				this.flowers[i][j].display();
				this.scene.popMatrix();
			}
		}
	}
}