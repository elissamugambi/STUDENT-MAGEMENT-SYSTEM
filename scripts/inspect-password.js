const bcrypt = require('bcryptjs');
const password = 'admin123';
const hash = '$2a$10$GKP7jCfe.1cSwHqd6CUP6.WBrfIfnJvwxN6pebUnvXHwLDQxf/Gk.';

bcrypt.compare(password, hash).then((ok) => {
  console.log('password-match', ok);
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
