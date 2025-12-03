document.getElementById('meuForm').addEventListener('submit', function(e){
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const fone = document.getElementById('fone').value.trim();
    const msg = document.getElementById('mensagem');
    if(!nome || !email || !fone){
        msg.textContent = "Preencha todos os campos.";
        return;
    }
    if(nome.length < 5 || nome.length > 40){
        msg.textContent = "Nome deve ter entre 5 e 40 caracteres.";
        return;
    }
    if(!email.includes('@')){
        msg.textContent = "Email inválido.";
        return;
    }
    if(fone.replace(/\D/g,'').length != 11){
        msg.textContent = "Fone deve ter 11 dígitos (DDD + número).";
        return;
    }
    msg.textContent = "Formulário enviado com sucesso!";
    msg.classList.remove('erro');
    msg.classList.add('sucesso');
});
