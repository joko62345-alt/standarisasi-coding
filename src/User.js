const MIN_AGE = 0;
const MAX_AGE = 150;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Memastikan nama berupa teks yang tidak kosong.
 * @param {string} name - Nama pengguna
 * @throws {Error} Jika nama bukan teks atau kosong
 */
function validateName(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new Error('Name required');
  }
}

/**
 * Memastikan email memiliki format dasar nama@domain.tld.
 * @param {string} email - Alamat email
 * @throws {Error} Jika format email tidak valid
 */
function validateEmail(email) {
  if (!email || !EMAIL_PATTERN.test(email)) {
    throw new Error('Invalid email');
  }
}

/**
 * Memastikan umur, jika diisi, berupa angka dalam rentang yang diizinkan.
 * @param {number} [age] - Umur pengguna
 * @throws {Error} Jika umur bukan angka atau di luar rentang
 */
function validateAge(age) {
  if (age == null) {
    return;
  }
  if (!Number.isFinite(age) || age < MIN_AGE || age > MAX_AGE) {
    throw new Error(
      `Invalid age: must be a number between ${MIN_AGE} and ${MAX_AGE}`
    );
  }
}

/** Data pengguna yang sudah tervalidasi. */
class User {
  /**
   * @param {string} name - Nama pengguna
   * @param {string} email - Alamat email
   * @param {number} [age] - Umur pengguna
   */
  constructor(name, email, age) {
    validateName(name);
    validateEmail(email);
    validateAge(age);
    this.name = name;
    this.email = email;
    this.age = age;
  }

  /** @returns {string} Nama pengguna */
  getName() {
    return this.name;
  }

  /** @returns {string} Email pengguna */
  getEmail() {
    return this.email;
  }

  /** @returns {number|undefined} Umur pengguna */
  getAge() {
    return this.age;
  }
}

module.exports = User;
