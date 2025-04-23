function limparValor(){
    document.getElementById('tela').value = '';

}

function adicionarValor(value){
    document.getElementById('tela').value += value;

}

function calcular(){
    try{
        const result = eval(document.getElementById('tela').value);
        document.getElementById('tela').value = result;
    }
    catch{
        document.getElementById('tela').value= 'Erro!'
    }
}