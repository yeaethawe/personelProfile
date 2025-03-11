for (i in document.documentElement){
    console.table(i)
}
//console.log(document.textContent)
document.documentElement.onclick = () => {
    document.documentElement.blur()
}