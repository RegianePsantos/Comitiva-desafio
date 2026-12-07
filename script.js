    const form = document.getElementById('inscricaoForm');
    const dataInput = document.getElementById('dataNascimento');
    const cpfInput = document.getElementById('cpf');
    const emailInput = document.getElementById('email');
    const telefoneInput = document.getElementById('telefone');

    // Funções auxiliares para exibir ou limpar erros
    function mostrarErro(input, elementoErro, mensagem) {
      input.classList.add('input-error');
      elementoErro.textContent = mensagem;
      elementoErro.classList.add('visible');
    }

    function limparErro(input, elementoErro) {
      input.classList.remove('input-error');
      elementoErro.textContent = '';
      elementoErro.classList.remove('visible');
    }

    // Máscaras automáticas durante a digitação
    dataInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length >= 5) {
        v = v.replace(/^(\d{2})(\d{2})(\d{0,4}).*/, '$1/$2/$3');
      } else if (v.length >= 3) {
        v = v.replace(/^(\d{2})(\d{0,2})/, '$1/$2');
      }
      e.target.value = v;
    });

    cpfInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });

    telefoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      }
      e.target.value = v;
    });

    // 1. Validação de Data de Nascimento (data real e não futura)
    function validarDataNascimento(valor) {
      const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
      const match = valor.match(regex);
      if (!match) return false;

      const dia = parseInt(match[1], 10);
      const mes = parseInt(match[2], 10);
      const ano = parseInt(match[3], 10);

      if (mes < 1 || mes > 12 || dia < 1 || dia > 31 || ano < 1900) return false;

      const dataObj = new Date(ano, mes - 1, dia);
      if (
        dataObj.getFullYear() !== ano ||
        dataObj.getMonth() !== mes - 1 ||
        dataObj.getDate() !== dia
      ) {
        return false;
      }

      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);
      if (dataObj > hoje) return false;

      return true;
    }

    // 2. Validação de CPF (11 dígitos + cálculo oficial dos dígitos verificadores)
    function validarCPF(cpf) {
      const numeros = cpf.replace(/\D/g, '');
      if (numeros.length !== 11) return false;
      if (/^(\d)\1{10}$/.test(numeros)) return false;

      let soma = 0;
      for (let i = 0; i < 9; i++) {
        soma += parseInt(numeros.charAt(i)) * (10 - i);
      }
      let resto = (soma * 10) % 11;
      if (resto === 10 || resto === 11) resto = 0;
      if (resto !== parseInt(numeros.charAt(9))) return false;

      soma = 0;
      for (let i = 0; i < 10; i++) {
        soma += parseInt(numeros.charAt(i)) * (11 - i);
      }
      resto = (soma * 10) % 11;
      if (resto === 10 || resto === 11) resto = 0;
      if (resto !== parseInt(numeros.charAt(10))) return false;

      return true;
    }

    // 3. Validação de E-mail
    function validarEmail(email) {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email.trim());
    }

    // 4. Validação de Telefone (DDD + número: 10 ou 11 dígitos)
    function validarTelefone(telefone) {
      const apenasNumeros = telefone.replace(/\D/g, '');
      return apenasNumeros.length === 10 || apenasNumeros.length === 11;
    }

    // Validação em tempo real ao sair do campo (blur)
    dataInput.addEventListener('blur', () => {
      const erro = document.getElementById('erroData');
      if (!validarDataNascimento(dataInput.value)) {
        mostrarErro(dataInput, erro, 'Insira uma data de nascimento válida');
      } else {
        limparErro(dataInput, erro);
      }
    });

    cpfInput.addEventListener('blur', () => {
      const erro = document.getElementById('erroCpf');
      if (!validarCPF(cpfInput.value)) {
        mostrarErro(cpfInput, erro, 'Insira um CPF válido');
      } else {
        limparErro(cpfInput, erro);
      }
    });

    emailInput.addEventListener('blur', () => {
      const erro = document.getElementById('erroEmail');
      if (!validarEmail(emailInput.value)) {
        mostrarErro(emailInput, erro, 'Insira um e-mail válido');
      } else {
        limparErro(emailInput, erro);
      }
    });

    telefoneInput.addEventListener('blur', () => {
      const erro = document.getElementById('erroTelefone');
      if (!validarTelefone(telefoneInput.value)) {
        mostrarErro(telefoneInput, erro, 'Insira um número de telefone válido');
      } else {
        limparErro(telefoneInput, erro);
      }
    });

    // Validação completa no envio do formulário
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let formularioValido = true;

      if (!validarDataNascimento(dataInput.value)) {
        mostrarErro(dataInput, document.getElementById('erroData'), 'Insira uma data de nascimento válida');
        formularioValido = false;
      } else {
        limparErro(dataInput, document.getElementById('erroData'));
      }

      if (!validarCPF(cpfInput.value)) {
        mostrarErro(cpfInput, document.getElementById('erroCpf'), 'Insira um CPF válido');
        formularioValido = false;
      } else {
        limparErro(cpfInput, document.getElementById('erroCpf'));
      }

      if (!validarEmail(emailInput.value)) {
        mostrarErro(emailInput, document.getElementById('erroEmail'), 'Insira um e-mail válido');
        formularioValido = false;
      } else {
        limparErro(emailInput, document.getElementById('erroEmail'));
      }

      if (!validarTelefone(telefoneInput.value)) {
        mostrarErro(telefoneInput, document.getElementById('erroTelefone'), 'Insira um número de telefone válido');
        formularioValido = false;
      } else {
        limparErro(telefoneInput, document.getElementById('erroTelefone'));
      }

      if (formularioValido) {
        alert('Inscrição realizada com sucesso!');
        form.reset();
      }
    });

    // Limpar mensagens de erro ao clicar em Cancelar
    form.addEventListener('reset', () => {
      limparErro(dataInput, document.getElementById('erroData'));
      limparErro(cpfInput, document.getElementById('erroCpf'));
      limparErro(emailInput, document.getElementById('erroEmail'));
      limparErro(telefoneInput, document.getElementById('erroTelefone'));
    });