attribute vec2 xy;
varying vec2 sceneUV;
void main(){sceneUV=vec2(xy.x*.5+.5,.5-xy.y*.5);gl_Position=vec4(xy,0.,1.);}
