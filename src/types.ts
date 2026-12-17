export type Item={id:string;name:string;q:number/*milésimos*/;unit:string;price:number/*centavos*/;cat:string;bought:boolean};
export type List={id:string;name:string;budget:number;items:Item[];done?:string};
export type Quote={id:string;product:string;unit:string;store:string;price:number};
export type Fav={id:string;name:string;unit:string;cat:string;q:number;price:number};
export type Model={id:string;name:string;budget:number;items:Item[]};
export type Price={id:string;name:string;unit:string;price:number;date:string;store?:string};
export type Data={lists:List[];quotes:Quote[];favs:Fav[];models:Model[];log:Price[]};
