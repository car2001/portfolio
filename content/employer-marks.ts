type Mark = {href:string;src:string;width:number;height:number;dark?:boolean};

export const brandMarks: Readonly<Partial<Record<string,Mark>>> = {
  'ntt-data': {href:'https://www.nttdata.com/global/ja/news/release/2025/050904/',src:'/organizations/ntt-data.webp',width:360,height:74,dark:true},
  bcp: {href:'https://www.viabcp.com/',src:'/organizations/bcp.webp',width:360,height:91},
  wedox: {href:'https://wedox.co/',src:'/organizations/wedox.webp',width:360,height:74,dark:true},
  pressto: {href:'https://mx.pressto.com/',src:'/organizations/pressto.webp',width:360,height:95},
  buplat: {href:'https://buplat.com/',src:'/organizations/buplat.webp',width:360,height:90,dark:true},
  quipuk: {href:'https://www.quipuk.pe/',src:'/organizations/quipuk.webp',width:100,height:100,dark:true},
};
