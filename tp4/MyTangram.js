import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';
import {MyDiamond} from './MyDiamond.js';
import {MyTriangle} from './MyTriangle.js';
import {MyParallelogram} from './MyParallelogram.js';
import {MyTriangleSmall} from './MyTriangleSmall.js';
import {MyTriangleBig} from './MyTriangleBig.js';

/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
	constructor(scene) {
		super(scene);
        this.diamond = new MyDiamond(scene);
        this.triangle = new MyTriangle(scene);
        this.parallelogram = new MyParallelogram(scene);
        this.triangleSmall1 = new MyTriangleSmall(scene, [0.25, 0.75, 0.5, 0.5, 0.75, 0.75]);
        this.triangleSmall2 = new MyTriangleSmall(scene, [0, 0, 0, 0.5, 0.25, 0.25]);
        this.triangleBig1 = new MyTriangleBig(scene, [0,0,0.5,0.5, 1,0]);
        this.triangleBig2 = new MyTriangleBig(scene, [1,0,0.5,0.5, 1,1]);

        this.initMaterials();

	}


        // materials
        initMaterials() {
        
            this.tangramMaterial = new CGFappearance(this.scene);
            this.tangramMaterial.setAmbient(0.1, 0.1, 0.1, 1);
            this.tangramMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
            this.tangramMaterial.setSpecular(0.1, 0.1, 0.1, 1);
            this.tangramMaterial.setShininess(10.0);
            this.tangramMaterial.loadTexture('images/tangram.png');
            this.tangramMaterial.setTextureWrap('REPEAT', 'REPEAT');

            this.orange = new CGFappearance(this.scene);
            this.orange.setAmbient(1, 0.2, 0, 1);
            this.orange.setDiffuse(0, 0, 0, 1);
            this.orange.setSpecular(0.8, 0.8, 0.8, 1);
            this.orange.setShininess(10.0);
            this.orange.setColor(1, 0.5, 0, 1);
    
            this.blue = new CGFappearance(this.scene);
            this.blue.setAmbient(0, 0.2, 1, 1);
            this.blue.setDiffuse(0, 0, 0, 1);
            this.blue.setSpecular(0.8, 0.8, 0.8, 1);
            this.blue.setShininess(10.0);
            this.blue.setColor(0, 0.5, 1, 1);
    
            this.pink = new CGFappearance(this.scene);
            this.pink.setAmbient(1, 0.2, 1, 1);
            this.pink.setDiffuse(0, 0, 0, 1);
            this.pink.setSpecular(0.8, 0.8, 0.8, 1);
            this.pink.setShininess(10.0);
            this.pink.setColor(1, 0.5, 1, 1);
    
            this.yellow = new CGFappearance(this.scene);
            this.yellow.setAmbient(1, 1, 0, 1);
            this.yellow.setDiffuse(0, 0, 0, 1);
            this.yellow.setSpecular(0.8, 0.8, 0.8, 1);
            this.yellow.setShininess(10.0);
            this.yellow.setColor(1, 1, 0, 1);
    
            this.red = new CGFappearance(this.scene);
            this.red.setAmbient(1, 0, 0, 1);
            this.red.setDiffuse(0, 0, 0, 1);
            this.red.setSpecular(0.8, 0.8, 0.8, 1);
            this.red.setShininess(10.0);
            this.red.setColor(1, 0, 0, 1);
    
            this.purple = new CGFappearance(this.scene);
            this.purple.setAmbient(0.5, 0, 0.5, 1);
            this.purple.setDiffuse(0, 0, 0, 1);
            this.purple.setSpecular(0.8, 0.8, 0.8, 1);
            this.purple.setShininess(10.0);
            this.purple.setColor(0.5, 0, 0.5, 1);
        }

    display() {
        var translateDiamond = [
            1.0, 0.0, 0.0, 0.0,
            0.0, 1.0, 0.0, 0.0,
            0.0, 0.0, 1.0, 0.0,
            1.0, 4.0, 0.0, 1.0,
        ];
        
        // Display the diamond
        
        this.scene.pushMatrix();
        this.scene.multMatrix(translateDiamond);
        this.tangramMaterial.apply();
        this.diamond.display();
        this.scene.popMatrix();
        
        // Display the triangle
        //this.pink.apply();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 4, 0, 0, 1);
        this.scene.translate(-1, 1, 0);
        this.triangle.display();
        this.scene.popMatrix();

        // Display the parallelogram
        //this.yellow.apply();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 1, 0, 0);
        this.parallelogram.display();
        this.scene.popMatrix();

        // Display the 2 small triangles
        //this.red.apply();
        this.scene.pushMatrix();
        this.scene.translate(-3.5, 0, 0);
        this.triangleSmall1.display();
        //this.purple.apply();
        this.scene.popMatrix();
        this.scene.pushMatrix();

        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.translate(-3.5, 1, 0);
        this.triangleSmall2.display();
        this.scene.popMatrix();

        // Display the 2 big triangles
        //this.blue.apply();
        this.triangleBig1.display();
        //this.orange.apply();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.translate(-1, -3, 0);
        this.triangleBig2.display();
        this.scene.popMatrix();
    }
    
    enableNormalViz(){
        this.diamond.enableNormalViz();
        this.triangle.enableNormalViz();
        this.parallelogram.enableNormalViz();
        this.triangleSmall.enableNormalViz();
        this.triangleBig.enableNormalViz();
    }

    disableNormalViz(){
        this.diamond.disableNormalViz();
        this.triangle.disableNormalViz();
        this.parallelogram.disableNormalViz();
        this.triangleSmall.disableNormalViz();
        this.triangleBig.disableNormalViz();
    }

    initBuffers(){
        this.diamond.initBuffers();
        this.triangle.initBuffers();
        this.parallelogram.initBuffers();
        this.triangleSmall.initBuffers();
        this.triangleBig.initBuffers();
    }

    updateBuffers(complexity){
        this.diamond.updateBuffers(complexity);
        this.triangle.updateBuffers(complexity);
        this.parallelogram.updateBuffers(complexity);
        this.triangleSmall.updateBuffers(complexity);
        this.triangleBig.updateBuffers(complexity);
    }





}

