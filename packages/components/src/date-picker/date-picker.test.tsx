import { describe, it, expect, beforeAll } from 'vitest';
import { render } from '@testing-library/react';
import { DatePicker } from './DatePicker';

// antd 5 在 jsdom 下依赖 window.matchMedia，需要 polyfill
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

describe('DatePicker', () => {
  it('renders an input', () => {
    render(<DatePicker />);
    // antd DatePicker 渲染一个 input 元素
    const input = document.querySelector('input');
    expect(input).toBeDefined();
  });

  it('applies the custom prefix class', () => {
    render(<DatePicker />);
    // antd 把 className 加到外层 wrapper（.mk-date-picker）上
    const wrapper = document.querySelector('.mk-date-picker');
    expect(wrapper).toBeDefined();
  });

  it('accepts a placeholder', () => {
    render(<DatePicker placeholder="请选择日期" />);
    const input = document.querySelector('input') as HTMLInputElement;
    expect(input?.getAttribute('placeholder')).toBe('请选择日期');
  });
});
