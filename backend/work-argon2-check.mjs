import argon2 from 'argon2';

const hash = await argon2.hash('MiClave123', {
  type: argon2.argon2id,
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
});

const ok = await argon2.verify(hash, 'MiClave123');
const bad = await argon2.verify(hash, 'ClaveIncorrecta');

process.stdout.write(JSON.stringify({ ok, bad, hash }));
