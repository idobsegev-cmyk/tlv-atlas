// L_Aeq at receivers from point sources with building screening on a raster. args: in out
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <pthread.h>
typedef struct{int W,H;double x0,y0,cell;unsigned char*m;int R,S;double*rx,*ry,*rc;double*sx,*sy,*sp,*sr,*sa;double A0,A1,AM;int*gh,*gn;int gw,ghh;double*out;}G;
static G g;static const double GC=100;
typedef struct{int a,b;}T;
static void*run(void*v){T*t=v;for(int i=t->a;i<t->b;i++){double X=g.rx[i],Y=g.ry[i],E=0;int cx=(X-g.x0)/GC,cy=(Y-g.y0)/GC,K=7;
 for(int yy=cy-K;yy<=cy+K;yy++)for(int xx=cx-K;xx<=cx+K;xx++){if(xx<0||yy<0||xx>=g.gw||yy>=g.ghh)continue;
  for(int s=g.gh[yy*g.gw+xx];s>=0;s=g.gn[s]){double dx=g.sx[s]-X,dy=g.sy[s]-Y,r=sqrt(dx*dx+dy*dy);if(r>g.sr[s])continue;if(r<2.5)r=2.5;
   double L=g.sp[s]-20*log10(r)-8-0.005*r;if(L<20)continue;
   double st=g.cell*0.9;int n=(int)(r/st);int b=0;for(int k=1;k<n;k++){double f=(double)k/n;int ix=(X+dx*f-g.x0)/g.cell,iy=(Y+dy*f-g.y0)/g.cell;if(ix<0||iy<0||ix>=g.W||iy>=g.H)continue;b+=g.m[(long)iy*g.W+ix];}
   double bl=b*st;if(bl>1.5*g.cell){double A=g.A0+g.A1*bl;if(A>g.AM)A=g.AM;L-=A;}else if(r<80)L+=g.rc[i];
   L-=g.sa[s];E+=pow(10,L/10);}}
 g.out[i]=E;}return 0;}
int main(int c,char**v){FILE*f=fopen(v[1],"rb");int h[4];if(fread(h,4,4,f)!=4)return 1;g.W=h[0];g.H=h[1];g.R=h[2];g.S=h[3];double p[6];if(fread(p,8,6,f)!=6)return 1;g.x0=p[0];g.y0=p[1];g.cell=p[2];g.A0=p[3];g.A1=p[4];g.AM=p[5];
 g.m=malloc((long)g.W*g.H);if(!fread(g.m,1,(long)g.W*g.H,f))return 1;
#define RD(q,n) q=malloc(8L*(n));if(fread(q,8,n,f)!=(size_t)(n))return 1;
 RD(g.rx,g.R)RD(g.ry,g.R)RD(g.rc,g.R)RD(g.sx,g.S)RD(g.sy,g.S)RD(g.sp,g.S)RD(g.sr,g.S)RD(g.sa,g.S)fclose(f);
 g.gw=(int)(g.W*g.cell/GC)+2;g.ghh=(int)(g.H*g.cell/GC)+2;g.gh=malloc(4L*g.gw*g.ghh);g.gn=malloc(4L*g.S);for(int i=0;i<g.gw*g.ghh;i++)g.gh[i]=-1;
 for(int s=0;s<g.S;s++){int x=(g.sx[s]-g.x0)/GC,y=(g.sy[s]-g.y0)/GC;if(x<0||y<0||x>=g.gw||y>=g.ghh){g.gn[s]=-1;continue;}g.gn[s]=g.gh[y*g.gw+x];g.gh[y*g.gw+x]=s;}
 g.out=calloc(g.R,8);pthread_t t[2];T a[2]={{0,g.R/2},{g.R/2,g.R}};for(int i=0;i<2;i++)pthread_create(&t[i],0,run,&a[i]);for(int i=0;i<2;i++)pthread_join(t[i],0);
 f=fopen(v[2],"wb");fwrite(g.out,8,g.R,f);fclose(f);return 0;}
