const ShoppingCart = require('../src/ShoppingCart');
const User = require('../src/User');

describe('validasi input', () => {
  test('should throw error when quantity is negative', () => {
    const cart = new ShoppingCart();
    const act = () => cart.addItem({ name: 'A', price: 1000, quantity: -5 });
    expect(act).toThrow('Quantity must be a positive number');
  });

  test('should throw error when discount is NaN', () => {
    const cart = new ShoppingCart();
    const act = () => cart.calculateTotal(NaN);
    expect(act).toThrow('Invalid discount rate');
  });

  test('should throw error when age is not a number', () => {
    const act = () => new User('Joko', 'a@b.com', 'abc');
    expect(act).toThrow('Invalid age');
  });

  test('should allow user when age is omitted', () => {
    const user = new User('Joko', 'a@b.com');
    expect(user.getAge()).toBeUndefined();
  });
});
