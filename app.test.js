const { greet } = require('./app');

test('greets by name', () => {
  expect(greet('World')).toBe('Hello, World!');
});
