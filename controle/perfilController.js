export async function getPerfilController(req, res) {
  console.log('Entrou na rota /perfil com o usuário:', req.user);

  res.json({
    name: req.user.name,
    mensagem: `Bem-vindo, ${req.user.name}`,
    email: req.user.email,
  });
}
