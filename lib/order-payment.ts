export function confirmationPath(params:URLSearchParams,method:string):string|null {
 if(!['card','paypal','apple'].includes(method))return null;
 const query=new URLSearchParams();
 for(const key of ['sessionId','seats'])query.set(key,params.get(key)??'');
 if(!query.get('sessionId')||!query.get('seats'))return null;
 query.set('method',method);return '/order/confirm?'+query;
}
