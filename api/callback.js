export default function handler(req, res) {
  const token = req.query.token;
  const state = req.query.state;

  if (!token) {
    return res.status(400).json({
      error: "Token não recebido!"
    });
  }

  return res.status(200).json({
    message: "Token JWT recebido com sucesso!",
    token: token,
    state: state
  });
}
