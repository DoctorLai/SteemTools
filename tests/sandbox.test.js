'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { formatLogPart, formatLogArgs } = require('../js/sandbox.js');

describe('formatLogPart', () => {
  it('returns strings unchanged', () => {
    expect(formatLogPart('hello')).toBe('hello');
  });

  it('serialises plain objects as JSON', () => {
    expect(formatLogPart({ a: 1, b: 'x' })).toBe('{"a":1,"b":"x"}');
  });

  it('serialises numbers and booleans', () => {
    expect(formatLogPart(42)).toBe('42');
    expect(formatLogPart(false)).toBe('false');
  });

  it('falls back to String() when JSON serialisation fails', () => {
    const circular = {};
    circular.self = circular;
    expect(formatLogPart(circular)).toBe('[object Object]');
  });
});

describe('formatLogArgs', () => {
  it('joins multiple arguments with a single space', () => {
    expect(formatLogArgs(['a', { b: 2 }, 3])).toBe('a {"b":2} 3');
  });

  it('returns an empty string for no arguments', () => {
    expect(formatLogArgs([])).toBe('');
  });
});

describe('sandbox page', () => {
  const source = fs.readFileSync(path.resolve(__dirname, '..', 'js', 'sandbox.js'), 'utf8');
  const popup = { postMessage: jest.fn() };
  const setOptions = jest.fn();
  let onMessage;

  beforeAll(() => {
    vm.runInNewContext(source, {
      window: { parent: popup, addEventListener: (type, handler) => (onMessage = handler) },
      console: {},
      steem: { api: { setOptions } },
    });
  });

  it('points steem.js at an HTTPS node, because its default server no longer exists', () => {
    expect(setOptions).toHaveBeenCalledWith({ url: 'https://api.steemit.com' });
  });

  it('runs code from the popup, and ignores every other sender', () => {
    const data = { type: 'steemtools:run-js', code: '1 + 1' };
    onMessage({ source: { postMessage: jest.fn() }, data });
    expect(popup.postMessage).not.toHaveBeenCalled();

    onMessage({ source: popup, data });
    const reply = { type: 'steemtools:sandbox-log', message: '2' };
    expect(popup.postMessage).toHaveBeenCalledWith(reply, '*');
  });
});
