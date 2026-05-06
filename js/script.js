// Obtém os elementos "formulário" e "Id" disponíveis na página
const frm = document.querySelector("form")
const comp = document.getElementById("inComprimento")
const maius = document.getElementById("inMaiusculas")
const minus = document.getElementById("inMinusculas")
const num = document.getElementById("inNumeros")
const simbol = document.getElementById("inSimbolos")
const resp = document.getElementById("inResposta")
const copia = document.getElementById("inCopiar")

// Caracteres separados para montar a senha conforme seleção do usuário
const letraMAI = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const letraMIN = "abcdefghijklmnopqrstuvwxyz"
const numeros = "0123456789"
const simbolos = "!@#$%^&*()_+-=[]{}|:,.?/"

/*
 * Constrói a senha sorteando índices aleatórios dentro do alfabeto resultante.
 * Retorna string vazia se nenhum grupo de caracteres estiver ativo.
*/
function geradorSenha(comprimento, ck_MAI, ck_MIN, ck_NUM, ck_SIM) {
    let caracteres = ""
    
    if (ck_MAI) caracteres += letraMAI
    if (ck_MIN) caracteres += letraMIN
    if (ck_NUM) caracteres += numeros
    if (ck_SIM) caracteres += simbolos

    if (caracteres === "") return ""

    let senha = ""
    for (let i = 0; i < comprimento; i++) {
        const indice = Math.floor(Math.random() * caracteres.length)
        senha += caracteres[indice]
    }
    return senha
}

// Intercepta o submit para gerar a senha sem recarregar a página
frm.addEventListener("submit", (e) => {
    e.preventDefault()

    const senhaGerada = geradorSenha(
        comp.value,
        maius.checked,
        minus.checked,
        num.checked,
        simbol.checked
    )
    resp.value = senhaGerada
})

// execCommand("copy") opera sobre o texto selecionado no input
copia.addEventListener("click", () => {
    resp.select()
    document.execCommand("copy")
    copia.innerText = "✅ Copiado!"
    setTimeout(() => (copia.innerText = "📋 Copiar"), 2000)
})

// Se a página for recarregada, o campo de "Resposta", volta a ficar em branco
window.addEventListener("load", () => {
    document.getElementById("inResposta").value = ""
})
