class contato{
  nome : string;
  numero : number;
  constructor(  nome : string,numero : number){
    this.nome = nome;
    this.numero = numero;
  }
}
class chamada{
amazenamento : contato [];
constructor(){
  this.amazenamento = [];
}
adicionar(){
  let adicionar1 : string = prompt("digite um nome")!;
  let adicionar2 : number = Number(prompt("digite um numero")!);
  let contato1 = new contato(adicionar1,adicionar2);
  this.amazenamento.push(contato1);
  alert("seu contato foi adicionador")
}
lista(){
   let meio = "contato : \n";
  for(let g : number = 0 ; g < this.amazenamento.length ; g++){
 meio = meio + this.amazenamento[g].nome + "-" + this.amazenamento[g].numero +'\n';
  }
   alert(meio);   
}
excluir(){
let meio = "contato: \n";
for(let y : number = 0; y < this.amazenamento.length ; y++){
  meio = meio + this.amazenamento[y].nome + "-"+ this.amazenamento[y].numero + "\n" 
}
let h : number = Number(prompt(meio + "digite um numero")!);
this.amazenamento.splice(h-1,1);
}
editar(){
let lista = "Lista: \n";
for(let i = 0; i < this.amazenamento.length;i++){
lista = lista + "->" +(i + 1)+ " Nome: " +(this.amazenamento[i].nome)+ " | Numero: " +(this.amazenamento[i].numero)+ ". " + "\n"; 
}
let resposta:number;
resposta = Number(prompt(lista+ "Escolha um numero para editar:"));
if(resposta >= 1 && resposta <= this.amazenamento.length){
let qual:number;
qual = Number(prompt('Qual voce deseja editar?: \n1->Nome: \n2->Numero ')!);
if(qual == 1){
let editarnome:string;
editarnome = String(prompt('Editar nome:')!);
this.amazenamento[resposta-1].nome = editarnome;
alert('Nome editado com sucesso');
}else if(qual == 2){
let editarnumero:number;
editarnumero = Number(prompt('Editar numero:')!);
this.amazenamento[resposta-1].numero = editarnumero; 
alert('Numero adicionado com sucesso');
}else{
alert('opcao invalida');
}
}else{
alert('numero invalido');
}
}
}
let io = new chamada();
let opcao : boolean = true;
while(opcao){
let perguntas : string = prompt("Escolha uma opcao abaixo \n  1 - adicionar \n 2 - editar \n 3 - lista de contato \n 4 - excluir \n 5 - sair")!;
if(perguntas == "1"){
  io.adicionar();
}
if(perguntas == "2"){
io.editar();
}
if(perguntas == "3"){
  io.lista();
}
if(perguntas == "4"){
io.excluir();
}if(perguntas == "5"){
  opcao = false;
  alert("vlw obg a todos")
}
}
