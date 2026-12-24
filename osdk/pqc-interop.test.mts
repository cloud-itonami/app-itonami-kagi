// Cross-provider check of the post-quantum formats (issue #8), with OpenSSL (through node:crypto)
// as the independent provider. It reads the pinned NIST ACVP vectors and the published fixtures
// that the former JDK provider wrote, and rebuilds the `kagi/kem/v1` combiner from its description
// in `src/kagi/crypto.cljk`. All keys here are public test fixtures. It makes no custody claim and
// does not replace an outside review.
import assert from "node:assert/strict";
import { createDecipheriv, createHash, createPrivateKey, createPublicKey, decapsulate, diffieHellman, encapsulate, generateKeyPairSync, hkdfSync, verify } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";

type Edn = string | number | { [key: string]: Edn };
/** The fixtures use only maps with keyword keys, strings and integers. Anything else is refused. */
function readEdn(text: string): Edn {
  const tokens = text.replace(/^\s*;.*$/gm, "").match(/"[^"\\]*"|[{}]|:[^\s,{}"]+|-?\d+|[^\s,]/g) ?? [];
  let i = 0;
  const value = (): Edn => {
    const token = tokens[i++];
    if (token === undefined) throw new Error("unexpected end of EDN");
    if (token.startsWith('"')) return token.slice(1, -1);
    if (/^-?\d+$/.test(token)) return Number(token);
    if (token !== "{") throw new Error(`unsupported EDN token ${token.slice(0, 20)}`);
    const map: { [key: string]: Edn } = {};
    while (tokens[i] !== "}") {
      const key = tokens[i++];
      if (!key?.startsWith(":")) throw new Error("EDN map key is not a keyword");
      map[key.slice(1)] = value();
    }
    i++;
    return map;
  };
  const result = value();
  assert.equal(i, tokens.length, "trailing EDN");
  return result;
}
const load = async (path: string) => {
  const root = readEdn(await readFile(join(import.meta.dirname, "..", "test", path), "utf8"));
  return (keys: string, encoding: "hex" | "base64") => {
    const found = keys.split(".").reduce<Edn | undefined>((at, key) => (typeof at === "object" ? at[key] : undefined), root);
    assert(typeof found === "string", `missing ${keys}`);
    return Buffer.from(found, encoding);
  };
};
const flip = (bytes: Buffer, at = 0) => {
  const copy = Buffer.from(bytes);
  copy[at]! ^= 1;
  return copy;
};

// Fixed DER headers around the raw FIPS encodings (OIDs 2.16.840.1.101.3.4.3.18 and .4.4.2).
const MLDSA65_SPKI = Buffer.from("308207b2300b0609608648016503040312038207a100", "hex");
const MLKEM768_PKCS8 = Buffer.from("30820978020100300b06096086480165030404020482096404820960", "hex");
const spki = (der: Buffer) => createPublicKey({ key: der, format: "der", type: "spki" });
const pkcs8 = (der: Buffer) => createPrivateKey({ key: der, format: "der", type: "pkcs8" });

test("NIST ACVP ML-DSA-65 signature 35 verifies, and any change refuses", async () => {
  const at = await load("vectors/nist-acvp-mldsa65-tc35.edn");
  const [publicKey, message, signature] = ["public-key", "message", "signature"].map((k) => at(k, "hex")) as [Buffer, Buffer, Buffer];
  assert.equal(publicKey.length, 1952);
  assert.equal(signature.length, 3309);
  const key = spki(Buffer.concat([MLDSA65_SPKI, publicKey]));
  assert.equal(verify(null, message, key, signature), true);
  assert.equal(verify(null, flip(message), key, signature), false);
  for (const position of [0, 48, 1700, 3308]) assert.equal(verify(null, message, key, flip(signature, position)), false, `byte ${position}`);
  assert.equal(verify(null, message, spki(Buffer.concat([MLDSA65_SPKI, flip(publicKey, 100)])), signature), false);
  assert.equal(verify(null, message, key, signature.subarray(0, 3308)), false);
});

test("NIST ACVP ML-KEM-768 decapsulation 86 matches, and a changed ciphertext is rejected implicitly", async () => {
  const at = await load("vectors/nist-acvp-mlkem768-tc86.edn");
  const key = pkcs8(Buffer.concat([MLKEM768_PKCS8, at("decapsulation-key", "hex")]));
  const ciphertext = at("ciphertext", "hex");
  const expected = at("shared-secret", "hex");
  assert.deepEqual(Buffer.from(decapsulate(key, ciphertext)), expected);
  const rejected = Buffer.from(decapsulate(key, flip(ciphertext)));
  assert.equal(rejected.length, 32);
  assert.notDeepEqual(rejected, expected);
  assert.deepEqual(Buffer.from(decapsulate(key, flip(ciphertext))), rejected, "implicit rejection is deterministic");
  assert.throws(() => decapsulate(key, ciphertext.subarray(1)));
});

const open = (key: Buffer, nonce: Buffer, sealed: Buffer, aad: Buffer) => {
  const gcm = createDecipheriv("aes-256-gcm", key, nonce).setAAD(aad).setAuthTag(sealed.subarray(-16));
  return Buffer.concat([gcm.update(sealed.subarray(0, -16)), gcm.final()]);
};
/** `combine-kem-shared`: HKDF-SHA256(ss_x || ss_pq, 32 zero bytes, info || SHA-256(transcript)). */
const combine = (ssX: Buffer, ssPq: Buffer, transcript: Buffer[]) =>
  Buffer.from(hkdfSync("sha256", Buffer.concat([ssX, ssPq]), Buffer.alloc(32),
    Buffer.concat([Buffer.from("kagi/kem/v1"), createHash("sha256").update(Buffer.concat(transcript)).digest()]), 32));

for (const fixture of ["jvm", "noble"]) {
  test(`${fixture} provider fixture: hybrid share, item and signatures open under OpenSSL`, async () => {
    const at = await load(`fixtures/${fixture}-crypto-vectors.edn`);
    const b = (keys: string) => at(keys, "base64");
    const [xPub, pqPub, ephemeral, pqCiphertext] = [b("recipient.secret.x-pub"), b("recipient.secret.pq-pub"), b("share.kem-ct.x"), b("share.kem-ct.pq")];
    const ssX = diffieHellman({ privateKey: pkcs8(b("recipient.secret.x")), publicKey: spki(ephemeral) });
    const ssPq = Buffer.from(decapsulate(pkcs8(b("recipient.secret.pq")), pqCiphertext));
    const shared = combine(ssX, ssPq, [xPub, ephemeral, pqPub, pqCiphertext]);
    const none = Buffer.alloc(0);
    const dek = open(shared, b("share.nonce"), b("share.wrapped"), none);
    assert.deepEqual(dek, b("sealed.dek"));
    assert.deepEqual(open(dek, b("sealed.nonce"), b("sealed.ciphertext"), b("aad")), b("message"));

    // Neither half alone, a substituted public key, nor another item's AAD opens anything.
    const wrong: Array<[string, Buffer]> = [
      ["classical half only", combine(ssX, Buffer.alloc(32), [xPub, ephemeral, pqPub, pqCiphertext])],
      ["post-quantum half only", combine(Buffer.alloc(32), ssPq, [xPub, ephemeral, pqPub, pqCiphertext])],
      ["substituted recipient key", combine(ssX, ssPq, [flip(xPub, 20), ephemeral, pqPub, pqCiphertext])],
      ["substituted post-quantum key", combine(ssX, ssPq, [xPub, ephemeral, flip(pqPub, 100), pqCiphertext])],
      ["changed post-quantum ciphertext", combine(ssX, Buffer.from(decapsulate(pkcs8(b("recipient.secret.pq")), flip(pqCiphertext))), [xPub, ephemeral, pqPub, flip(pqCiphertext)])],
    ];
    for (const [name, key] of wrong) assert.throws(() => open(key, b("share.nonce"), b("share.wrapped"), none), /authenticate/, name);
    assert.throws(() => open(dek, b("sealed.nonce"), b("sealed.ciphertext"), flip(b("aad"))));

    const [ed, mldsa] = [spki(b("signer.public.ed")), spki(b("signer.public.mldsa"))];
    assert.equal(ed.asymmetricKeyType, "ed25519");
    assert.equal(mldsa.asymmetricKeyType, "ml-dsa-65");
    for (const [key, signature] of [[ed, b("signature.ed")], [mldsa, b("signature.mldsa")]] as const) {
      assert.equal(verify(null, b("message"), key, signature), true);
      assert.equal(verify(null, flip(b("message")), key, signature), false);
    }
  });
}

test("OpenSSL can encapsulate to the fixture recipient key and the fixture secret key opens it", async () => {
  const at = await load("fixtures/jvm-crypto-vectors.edn");
  const { sharedKey, ciphertext } = encapsulate(spki(at("recipient.public.pq", "base64")));
  assert.deepEqual(decapsulate(pkcs8(at("recipient.secret.pq", "base64")), ciphertext), sharedKey);
  const { privateKey } = generateKeyPairSync("ml-kem-768");
  assert.notDeepEqual(decapsulate(privateKey, ciphertext), sharedKey, "another key does not");
});
