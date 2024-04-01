attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform sampler2D uSampler;
uniform float timeFactor;


varying vec2 vTextureCoord;
varying vec3 vertexPos;

void main() {

    vec2 offsetTextureCoord = aTextureCoord + vec2(timeFactor) * 0.01;
    
	vTextureCoord = offsetTextureCoord;

    vec4 color = texture2D(uSampler, offsetTextureCoord);
    
    
    vec3 zOffset = vec3 (0.0, 0.0, color.b * 0.1);
	vec4 changedVertexPosition = uPMatrix * uMVMatrix * vec4(aVertexPosition + zOffset, 1.0);

    gl_Position = changedVertexPosition;
}

