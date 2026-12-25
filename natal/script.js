const $ = (id) => document.getElementById(id);
const form = $('form'), email = $('email'), senha = $('senha'), entrar = $('entrar');

// 1. Validação com mensagens próprias
function validar(campo, erro, mensagem) {
  campo.setAttribute('aria-invalid', Boolean(mensagem));
  $(erro).textContent = mensagem;
  return !mensagem;
}

function validarEmail() {
  const ok = email.value.trim() && email.checkValidity();
  return validar(email, 'erro-email', ok ? '' : 'Escreve um e-mail válido.');
}

function validarSenha() {
  const ok = senha.value.length >= 8;
  return validar(senha, 'erro-senha', ok ? '' : 'Usa pelo menos 8 caracteres.');
}

// 2. Mostrar e esconder a palavra-passe
$('ver').addEventListener('click', () => {
  const mostrar = senha.type === 'password';
  senha.type = mostrar ? 'text' : 'password';
  $('ver').textContent = mostrar ? 'Esconder' : 'Mostrar';
  $('ver').setAttribute('aria-pressed', mostrar);
});

// 3. Envio simulado
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const emailOk = validarEmail();
  const senhaOk = validarSenha();
  if (!emailOk) return email.focus();
  if (!senhaOk) return senha.focus();

  entrar.disabled = true;
  entrar.textContent = 'A entrar...';

  setTimeout(() => {
    const nome = email.value.trim().split('@')[0];
    $('saudacao').textContent = `Feliz Natal, ${nome}!`;
    form.hidden = true;
    $('sucesso').hidden = false;
    $('saudacao').focus();
    nevar();
  }, 1200);
});

$('voltar').addEventListener('click', () => location.reload());

// 4. Neve (desligada para quem prefere menos movimento)
function nevar() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = $('neve'), ctx = canvas.getContext('2d');
  const ajustar = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  ajustar();
  addEventListener('resize', ajustar);

  const flocos = Array.from({ length: 90 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 3 + 1,
    v: Math.random() + 0.5,
  }));

  (function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    for (const f of flocos) {
      f.y = f.y > canvas.height ? 0 : f.y + f.v;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(desenhar);
  })();
}

// Limpa o erro assim que o utilizador corrige o campo
email.addEventListener('input', () => validar(email, 'erro-email', ''));
senha.addEventListener('input', () => validar(senha, 'erro-senha', ''));
