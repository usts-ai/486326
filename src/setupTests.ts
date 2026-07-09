// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

jest.mock('framer-motion', () => {
  const React = require('react');
  const filterMotionProps = (props: Record<string, unknown>) => {
    const filtered: Record<string, unknown> = {};
    Object.keys(props).forEach((key) => {
      if (!key.startsWith('while') && key !== 'animate' && key !== 'initial' && key !== 'exit' && key !== 'transition' && key !== 'viewport') {
        filtered[key] = props[key];
      }
    });
    return filtered;
  };
  const handler = {
    get: (_target: unknown, prop: string) => {
      return React.forwardRef(({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>, ref: React.Ref<HTMLElement>) =>
        React.createElement(prop, { ...filterMotionProps(props), ref }, children)
      );
    },
  };
  return {
  motion: new Proxy({}, handler),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
  useTransform: () => ({ get: () => 0 }),
  useInView: () => true,
  };
});
