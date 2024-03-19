#ifdef GL_ES
precision highp float;
#endif

varying float vY;

void main() {
    if (vY > 0.0) {
        gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0); // Yellow for the top half
    } else {
        gl_FragColor = vec4(0.0, 0.0, 1.0, 1.0); // Blue for the bottom half
    }
}