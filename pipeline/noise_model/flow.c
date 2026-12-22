// all-or-nothing car assignment: for each origin, Dijkstra; demand to node j = Oi * Dj * exp(-t/tau) / sum ; accumulate over the tree
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{double d;int n;}H;
static H*h;static int hn;
static void push(double d,int n){int i=hn++;while(i>0){int p=(i-1)/2;if(h[p].d<=d)break;h[i]=h[p];i=p;}h[i].d=d;h[i].n=n;}
static H pop(void){H r=h[0],x=h[--hn];int i=0;for(;;){int c=2*i+1;if(c>=hn)break;if(c+1<hn&&h[c+1].d<h[c].d)c++;if(h[c].d>=x.d)break;h[i]=h[c];i=c;}h[i]=x;return r;}
int main(int ac,char**av){ // in: file; layout ints N M K ; int E[2M]; double cost[M] (<0 = closed); double O[K]; int on[K]; double D[N]; double tau
 FILE*f=fopen(av[1],"rb");int N,M,K;fread(&N,4,1,f);fread(&M,4,1,f);fread(&K,4,1,f);
 int*E=malloc(8L*M);double*c=malloc(8L*M),*O=malloc(8L*K),*D=malloc(8L*N),tau;int*on=malloc(4L*K);
 fread(E,4,2L*M,f);fread(c,8,M,f);fread(O,8,K,f);fread(on,4,K,f);fread(D,8,N,f);fread(&tau,8,1,f);fclose(f);
 int*st=calloc(N+2,4),*ad=malloc(8L*M),*ae=malloc(8L*M);for(long i=0;i<2L*M;i++)st[E[i]+1]++;for(int i=0;i<N;i++)st[i+1]+=st[i];int*w=malloc(4L*(N+1));memcpy(w,st,4L*(N+1));
 for(int e=0;e<M;e++){int a=E[2*e],b=E[2*e+1];ad[w[a]]=b;ae[w[a]++]=e;ad[w[b]]=a;ae[w[b]++]=e;}
 double*F=calloc(M,8),*d=malloc(8L*N),*q=malloc(8L*N);int*pe=malloc(4L*N),*pn=malloc(4L*N),*ord=malloc(4L*N);char*done=malloc(N);h=malloc(sizeof(H)*(4L*M+10));
 for(int k=0;k<K;k++){for(int i=0;i<N;i++){d[i]=1e18;done[i]=0;pe[i]=-1;}int no=0;hn=0;d[on[k]]=0;push(0,on[k]);
  while(hn){H x=pop();int u=x.n;if(done[u])continue;done[u]=1;ord[no++]=u;for(int j=st[u];j<st[u+1];j++){int e=ae[j];if(c[e]<0)continue;int v=ad[j];double nd=x.d+c[e];if(nd<d[v]){d[v]=nd;pe[v]=e;pn[v]=u;push(nd,v);}}}
  double S=0;for(int i=0;i<no;i++){int u=ord[i];q[u]=D[u]*exp(-d[u]/tau)*(d[u]>90?1:d[u]/90);S+=q[u];}if(S<=0)continue;double g=O[k]/S;
  for(int i=no-1;i>0;i--){int u=ord[i];F[pe[u]]+=q[u]*g;q[pn[u]]+=q[u];}}
 f=fopen(av[2],"wb");fwrite(F,8,M,f);fclose(f);return 0;}
