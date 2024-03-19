attribute vec3 aVertexPosition;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;

varying float vY;

void main() {
    vec4 pos = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
    vY = pos.y; // Convert from homogeneous coordinates to screen space
    gl_Position = pos;
}