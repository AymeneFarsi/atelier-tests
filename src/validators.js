function idValide(id) {
  return /^[0-9]+$/.test(String(id)) && Number(id) > 0;
}
function emailValide(email) {
  return typeof email === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}
module.exports = { idValide, emailValide };
