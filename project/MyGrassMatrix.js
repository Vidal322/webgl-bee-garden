import { CGFobject } from '../lib/CGF.js';
import { MyGrass } from './MyGrass.js';

/**
 * MyGrassMatrix
 * @constructor
 * @param scene - Reference to MyScene object
 * @param size - Size of the matrix, default is 20
 */
export class MyGrassMatrix extends CGFobject {
	constructor(scene, size = 20) {
        super(scene);
        this.size = size;
        this.matrix = [];
        this.xyScale = [];

        for (let i = 0; i < this.size; i++) {
            this.matrix.push([]);
            this.xyScale.push([]);
            for (let j = 0; j < this.size; j++) {
                const grass = new MyGrass(this.scene);
                this.matrix[i].push(grass);
                const x = Math.random() * 0.5 + 0.5;
                const y = Math.random() * 1 + 1.5;
                this.xyScale[i].push([x, y]);
            }
        }
    }

    display() {
        
        for (let i = 0; i < this.size; i++) {
            let distance = 0;
            for (let j = 0; j < this.size; j++) {
                this.scene.pushMatrix();
                this.scene.translate(distance, 0, i);
                this.scene.scale(this.xyScale[i][j][0], this.xyScale[i][j][1], 1);
                distance += this.xyScale[i][j][0] * 2;
                this.matrix[i][j].display();
                this.scene.popMatrix();
            }
        }
    }
	
}
