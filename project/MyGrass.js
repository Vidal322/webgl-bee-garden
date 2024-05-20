import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';

/**
 * MyGrass
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyGrass extends CGFobject {
	constructor(scene) {
        super(scene);

        this.triangle = new MyTriangle(scene);
        this.triangle1 = new MyTriangle(scene);
        this.triangle2 = new MyTriangle(scene);
        this.triangle3 = new MyTriangle(scene);

        this.grassColor = [0.0, 1.0, 0.0];
        this.grassMaterial = new CGFappearance(this.scene);
        this.grassMaterial.setAmbient(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
        this.grassMaterial.setDiffuse(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
        this.grassMaterial.setSpecular(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
        this.grassMaterial.setShininess(10.0);
        this.grassMaterial.loadTexture('images/grass.jpg');
        this.grassMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    display() {
        this.grassMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0.5, 1, 0);
        this.triangle.display();
        this.scene.translate(1, 0, 0);
        this.triangle1.display();
        this.scene.translate(-0.5, 1, 0);
        this.triangle2.display();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.translate(0, 2, 0);
        this.triangle3.display();
        this.scene.popMatrix();    
    }
	
}
