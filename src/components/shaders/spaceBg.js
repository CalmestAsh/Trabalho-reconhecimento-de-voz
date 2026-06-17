// Fullscreen-ish nebula shader. Renders flowing noise tinted between two colors.
// Uniforms are lerped on the JS side per slide/step for fluid morphing.

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uSpeed;
  uniform float uNoiseScale;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec2 uMouse;
  uniform vec2 uFlow;

  // --- simplex-ish noise (Ashima) ---
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i=floor(v+dot(v,C.yy));
    vec2 x0=v-i+dot(i,C.xx);
    vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
    vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
    i=mod289(i);
    vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
    vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
    m=m*m; m=m*m;
    vec3 x=2.0*fract(p*C.www)-1.0;
    vec3 h=abs(x)-0.5;
    vec3 ox=floor(x+0.5);
    vec3 a0=x-ox;
    m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
    vec3 g;
    g.x=a0.x*x0.x+h.x*x0.y;
    g.yz=a0.yz*x12.xz+h.yz*x12.yw;
    return 130.0*dot(m,g);
  }

  float fbm(vec2 p){
    float v=0.0; float a=0.5;
    for(int i=0;i<5;i++){ v+=a*snoise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main(){
    vec2 uv=vUv;
    vec2 p=(uv-0.5);
    p+=uMouse*0.06;
    p+=uFlow;            // directional pan that shifts per slide
    p*=uNoiseScale;
    float t=uTime*uSpeed*0.15;

    float n=fbm(p+vec2(t,t*0.6));
    float n2=fbm(p*1.7-vec2(t*0.8,t));
    float clouds=smoothstep(-0.6,0.9,n+n2*0.5);

    // base gradient between the two slide colors (kept dim for readability)
    vec3 col=mix(uColorA,uColorB,clouds);

    // glowing filaments (subtle)
    float fil=pow(abs(n2),2.0);
    col+=uColorA*fil*0.22;

    // radial falloff toward edges (vignette in scene)
    float d=length(uv-0.5);
    float vig=smoothstep(0.95,0.25,d);

    // dim the whole nebula so foreground text stays legible
    col*=uIntensity*vig*0.5;
    // keep it dark and deep
    col=mix(vec3(0.01,0.016,0.04), col, 0.8);

    gl_FragColor=vec4(col,1.0);
  }
`
